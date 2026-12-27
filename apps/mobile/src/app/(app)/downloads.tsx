import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { PageIntro } from '@/components/brand';
import { api } from '@/api';
import { errorMessageKey } from '@/api/errors';
import { useActiveCourse, useLang } from '@/api/hooks';
import { Button, Card, Chip, Dialog, EmptyState, IconButton, Notice, QueryView, Screen, Section, StatTile, Text, toast } from '@/components/ui';
import { downloads, outbox, useDownloadProgress, useIsOnline, type DownloadRecord } from '@/features/offline';
import { formatBytes, formatDate, formatNumber } from '@/i18n/format';
import { useSession } from '@/stores/session';

/** Offline downloads: storage usage, per-chapter delete, update check against the content manifest. */
export default function Downloads() {
  const { t } = useTranslation();
  const lang = useLang();
  const qc = useQueryClient();
  const online = useIsOnline();
  const me = useSession((s) => s.me);
  const { courseId: activeCourseId } = useActiveCourse();
  const [confirmAll, setConfirmAll] = useState(false);
  const setProgress = useDownloadProgress((s) => s.set);
  const list = useQuery({ queryKey: ['downloads', 'all'], queryFn: () => downloads.list() });
  const courseIds = [...new Set((list.data ?? []).map((r) => r.courseId))];
  const manifests = useQuery({
    queryKey: ['downloads', 'manifests', courseIds.join(',')],
    enabled: online && courseIds.length > 0,
    queryFn: async ({ signal }) => Promise.all(courseIds.map((id) => api.content.manifest(id, signal))),
  });
  const outdated = new Set(
    (manifests.data ?? []).flatMap((m) => downloads.outdated((list.data ?? []).filter((r) => r.courseId === m.courseId), m).map((r) => `${r.courseId}:${r.chapterId}`)),
  );

  const refresh = () => void qc.invalidateQueries({ queryKey: ['downloads'] });
  const rejected = useQuery({ queryKey: ['downloads', 'sync-rejected'], queryFn: () => outbox.rejected() });
  const clearRejected = useMutation({ mutationFn: () => outbox.clearRejected(), onSuccess: () => { toast(t('downloads.syncIssues.cleared'), 'info'); refresh(); } });
  const remove = useMutation({ mutationFn: (r: DownloadRecord) => downloads.remove(r.courseId, r.chapterId), onSuccess: () => { toast(t('downloads.removed'), 'info'); refresh(); } });
  const removeAll = useMutation({ mutationFn: () => downloads.removeAll(), onSuccess: () => { toast(t('downloads.removedAll'), 'info'); refresh(); } });
  const update = useMutation({
    mutationFn: async (r: DownloadRecord) => {
      try {
        await downloads.remove(r.courseId, r.chapterId);
        await downloads.download(r.courseId, r.chapterId, { level: r.level, title: r.title }, (p) => setProgress(r.chapterId, p));
      } finally {
        setProgress(r.chapterId, null);
      }
    },
    onSuccess: () => { toast(t('downloads.updated'), 'success'); refresh(); },
    onError: (e) => toast(t(errorMessageKey(e)), 'danger'),
  });

  const courseTitle = (courseId: string) => {
    const e = me?.enrollments.find((x) => x.courseId === courseId);
    return e ? `${e.targetLanguage.toUpperCase()} · ${e.instructionLanguage.toUpperCase()}` : courseId;
  };
  const total = (list.data ?? []).reduce((n, r) => n + r.sizeBytes, 0);
  const lessons = (list.data ?? []).reduce((n, r) => n + r.lessonIds.length, 0);

  return (
    <Screen back title={t('downloads.title')} right={list.data?.length ? <Button size="sm" variant="ghost" label={t('downloads.removeAll')} onPress={() => setConfirmAll(true)} /> : undefined}>
      <PageIntro art="spot-lantern" lead={t('downloads.intro')} />
      {rejected.data?.length ? (
        <Card>
          <View style={{ gap: 6 }}>
            <Text variant="bodyStrong">{t('downloads.syncIssues.title')}</Text>
            <Text>{t('downloads.syncIssues.body', { count: rejected.data.length })}</Text>
            <Text variant="caption" color="textMuted">{t('downloads.syncIssues.hint')}</Text>
            {rejected.data.slice(0, 5).map((op) => (
              <Text key={op.id} variant="caption" color="textMuted">{formatDate(op.occurredAt, lang)} · {op.type}{op.error ? ` — ${op.error}` : ''}</Text>
            ))}
            <Button size="sm" variant="secondary" label={t('downloads.syncIssues.clear')} onPress={() => clearRejected.mutate()} loading={clearRejected.isPending} />
          </View>
        </Card>
      ) : null}
      <QueryView query={list} isEmpty={(d) => d.length === 0} empty={<EmptyState icon="download" title={t('downloads.emptyTitle')} message={t('downloads.emptyBody')} />}>
        {(recs) => (
          <>
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <StatTile icon="download" value={formatBytes(total, lang)} label={t('downloads.storage')} />
              <StatTile icon="book" value={formatNumber(lessons, lang)} label={t('downloads.lessons')} tone="info" />
            </View>
            {outdated.size ? <Notice tone="info" icon="refresh" message={t('downloads.updatesAvailable', { count: outdated.size })} /> : null}
            {!online ? <Notice tone="info" message={t('downloads.offlineCheck')} /> : null}
            {courseIds.map((cid) => (
              <Section key={cid} title={courseTitle(cid)}>
                {recs.filter((r) => r.courseId === cid).map((r) => {
                  const old = outdated.has(`${r.courseId}:${r.chapterId}`);
                  return (
                    <Card
                      key={r.chapterId}
                      // saved chapters of the active course open directly (works offline too)
                      onPress={r.courseId === activeCourseId ? () => router.push({ pathname: '/chapter/[chapterId]', params: { chapterId: r.chapterId, level: r.level } }) : undefined}
                      accessibilityLabel={r.title ?? r.chapterId}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                        <View style={{ flex: 1, gap: 4 }}>
                          <View style={{ flexDirection: 'row', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
                            <Chip size="sm" label={r.level} />
                            <Text variant="bodyStrong">{r.title ?? r.chapterId}</Text>
                          </View>
                          <Text variant="caption" color="textMuted">
                            {t('downloads.meta', { lessons: r.lessonIds.length, size: formatBytes(r.sizeBytes, lang), date: formatDate(r.downloadedAt, lang) })}
                            {r.audio.length && r.audioCached < r.audio.length ? ` · ${t('downloads.audioPartial', { cached: r.audioCached, total: r.audio.length })}` : ''}
                          </Text>
                          {old ? <Button size="sm" variant="soft" icon="refresh" label={t('downloads.update')} onPress={() => update.mutate(r)} loading={update.isPending && update.variables?.chapterId === r.chapterId} disabled={!online} style={{ alignSelf: 'flex-start' }} /> : null}
                        </View>
                        <IconButton icon="trash" label={t('downloads.removeOne', { title: r.title ?? r.chapterId })} onPress={() => remove.mutate(r)} />
                      </View>
                    </Card>
                  );
                })}
              </Section>
            ))}
          </>
        )}
      </QueryView>
      <Dialog
        visible={confirmAll}
        title={t('downloads.removeAllTitle')}
        message={t('downloads.removeAllBody')}
        onDismiss={() => setConfirmAll(false)}
        actions={[
          { label: t('common.cancel'), variant: 'ghost', onPress: () => setConfirmAll(false) },
          { label: t('common.delete'), variant: 'danger', onPress: () => { setConfirmAll(false); removeAll.mutate(); } },
        ]}
      />
    </Screen>
  );
}
