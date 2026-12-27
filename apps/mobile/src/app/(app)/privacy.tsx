import type { ConsentDto } from '@gentle/shared';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { PageIntro } from '@/components/brand';
import { api } from '@/api';
import { errorMessageKey } from '@/api/errors';
import { useLang, useUpdateSettings } from '@/api/hooks';
import { Card, ListGroup, ListRow, QueryView, Screen, Section, SwitchRow, Text, toast } from '@/components/ui';
import { formatDate } from '@/i18n/format';
import { useSettings } from '@/stores/preferences';

const OPTIONAL: ConsentDto['type'][] = ['analytics', 'marketing', 'ai_processing', 'voice_processing'];

/** Consents (GDPR), leaderboard visibility, data export and deletion. */
export default function Privacy() {
  const { t } = useTranslation();
  const lang = useLang();
  const qc = useQueryClient();
  const settings = useSettings();
  const update = useUpdateSettings();
  const consents = useQuery({ queryKey: ['me', 'consents'], queryFn: ({ signal }) => api.me.consents(signal) });
  const set = useMutation({
    mutationFn: (c: ConsentDto) => api.me.setConsent(c),
    onSuccess: (list) => qc.setQueryData(['me', 'consents'], list),
    onError: (e) => toast(t(errorMessageKey(e)), 'danger'),
  });

  return (
    <Screen back title={t('privacy.title')}>
      <PageIntro art="spot-envelope" lead={t('privacy.intro')} />
      <Section title={t('privacy.consents')}>
        <QueryView query={consents} compact>
          {(list) => {
            const find = (type: ConsentDto['type']) => list.find((c) => c.type === type);
            const required = list.filter((c) => c.type === 'terms' || c.type === 'privacy');
            return (
              <>
                <Card padded={false}>
                  {OPTIONAL.map((type) => {
                    const c = find(type);
                    return (
                      <SwitchRow
                        key={type}
                        title={t(`privacy.consent.${type}`)}
                        subtitle={t(`privacy.consentSub.${type}`)}
                        value={!!c?.granted}
                        disabled={set.isPending}
                        onValueChange={(granted) => set.mutate({ type, granted, version: c?.version ?? '1', recordedAt: new Date().toISOString() })}
                      />
                    );
                  })}
                </Card>
                {required.map((c) => (
                  <Text key={c.type} variant="caption" color="textMuted">{t('privacy.accepted', { doc: t(`privacy.consent.${c.type}`), version: c.version, date: formatDate(c.recordedAt, lang) })}</Text>
                ))}
              </>
            );
          }}
        </QueryView>
      </Section>
      <Card padded={false}>
        <SwitchRow title={t('privacy.leaderboard')} subtitle={t('privacy.leaderboardSub')} value={settings.leaderboardOptIn} onValueChange={(v) => update.mutate({ leaderboardOptIn: v })} />
      </Card>
      <Section title={t('privacy.yourData')}>
        <ListGroup>
          <ListRow icon="share" title={t('export.title')} subtitle={t('export.sub')} onPress={() => router.push('/export')} />
          <ListRow icon="trash" title={t('deleteAccount.title')} danger onPress={() => router.push('/delete-account')} />
          <ListRow icon="shield" title={t('legal.privacy')} onPress={() => router.push('/legal/privacy')} />
          <ListRow icon="book" title={t('legal.terms')} onPress={() => router.push('/legal/terms')} />
        </ListGroup>
      </Section>
    </Screen>
  );
}
