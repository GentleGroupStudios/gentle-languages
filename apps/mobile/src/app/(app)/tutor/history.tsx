import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { api } from '@/api';
import { errorMessageKey } from '@/api/errors';
import { useLang } from '@/api/hooks';
import { Button, Chip, Dialog, EmptyState, IconButton, ListRow, QueryView, Screen, toast } from '@/components/ui';
import { useIsOnline } from '@/features/offline';
import { formatDateTime } from '@/i18n/format';

/** Conversation history with per-item delete and delete-all. */
export default function TutorHistory() {
  const { t } = useTranslation();
  const lang = useLang();
  const qc = useQueryClient();
  const online = useIsOnline();
  const q = useQuery({ queryKey: ['ai', 'conversations'], enabled: online, queryFn: ({ signal }) => api.ai.conversations(signal) });
  const [confirm, setConfirm] = useState<'all' | string | null>(null);
  const remove = useMutation({
    mutationFn: (target: 'all' | string) => (target === 'all' ? api.ai.removeAll() : api.ai.remove(target)),
    onSuccess: (_d, target) => {
      toast(target === 'all' ? t('tutor.deletedAll') : t('tutor.deleted'), 'success');
      void qc.invalidateQueries({ queryKey: ['ai'] });
    },
    onError: (e) => toast(t(errorMessageKey(e)), 'danger'),
  });

  return (
    <Screen back title={t('tutor.history')} scroll={false} right={q.data?.length ? <Button size="sm" variant="ghost" label={t('tutor.deleteAll')} onPress={() => setConfirm('all')} /> : undefined}>
      {!online ? <EmptyState icon="offline" title={t('tutor.offlineTitle')} message={t('tutor.offlineBody')} /> : (
        <QueryView query={q} isEmpty={(d) => d.length === 0} empty={<EmptyState icon="history" title={t('tutor.noConversations')} />}>
          {(list) => (
            <FlatList
              data={list}
              keyExtractor={(c) => c.id}
              contentContainerStyle={{ paddingBottom: 24 }}
              renderItem={({ item: c }) => (
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View style={{ flex: 1 }}>
                    <ListRow
                      icon={c.mode === 'roleplay' ? 'globe' : 'tutor'}
                      title={c.title || t(`tutor.mode.${c.mode}`)}
                      subtitle={`${t(`tutor.mode.${c.mode}`)} · ${t('tutor.messages', { count: c.messageCount })} · ${formatDateTime(c.updatedAt, lang)}`}
                      right={c.finished ? <Chip size="sm" tone="success" label={t('tutor.finished')} /> : undefined}
                      onPress={() => router.push({ pathname: '/tutor/chat/[id]', params: { id: c.id } })}
                    />
                  </View>
                  <IconButton icon="trash" label={t('tutor.deleteOne', { title: c.title || t(`tutor.mode.${c.mode}`) })} onPress={() => setConfirm(c.id)} />
                </View>
              )}
            />
          )}
        </QueryView>
      )}
      <Dialog
        visible={!!confirm}
        title={confirm === 'all' ? t('tutor.deleteAllTitle') : t('tutor.deleteOneTitle')}
        message={confirm === 'all' ? t('tutor.deleteAllBody') : t('tutor.deleteOneBody')}
        onDismiss={() => setConfirm(null)}
        actions={[
          { label: t('common.cancel'), variant: 'ghost', onPress: () => setConfirm(null) },
          { label: t('common.delete'), variant: 'danger', onPress: () => { const c = confirm!; setConfirm(null); remove.mutate(c); } },
        ]}
      />
    </Screen>
  );
}
