import type { ConversationResultDto } from '@gentle/shared';
import { useQuery } from '@tanstack/react-query';
import { router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { api } from '@/api';
import { useLang } from '@/api/hooks';
import { Button, Card, QueryView, Screen, Section, StatTile, Text } from '@/components/ui';
import { formatNumber } from '@/i18n/format';

/** Conversation results: summary, strengths, improvements, new vocabulary. */
export default function TutorResults() {
  const { t } = useTranslation();
  const lang = useLang();
  const { id } = useLocalSearchParams<{ id: string }>();
  // Set by the chat screen after finishing; otherwise finishing is requested here (idempotent server-side for finished chats).
  const q = useQuery<ConversationResultDto>({ queryKey: ['ai', 'result', id], enabled: !!id, staleTime: Infinity, retry: false, queryFn: () => api.ai.finish(id!) });

  return (
    <Screen back={() => router.replace('/tutor')} closeIcon title={t('tutor.resultsTitle')} footer={<Button label={t('common.done')} onPress={() => router.replace('/tutor')} />}>
      <QueryView query={q}>
        {(r) => (
          <>
            <StatTile icon="star" value={`+${formatNumber(r.xpEarned, lang)}`} label={t('results.xp')} tone="accent" />
            <Card tone="primary"><Text>{r.summary}</Text></Card>
            {r.strengths.length ? (
              <Section title={t('tutor.strengths')}>
                {r.strengths.map((s, i) => <Text key={i}>• {s}</Text>)}
              </Section>
            ) : null}
            {r.improvements.length ? (
              <Section title={t('tutor.improvements')}>
                {r.improvements.map((s, i) => <Text key={i}>• {s}</Text>)}
              </Section>
            ) : null}
            {r.newVocabulary.length ? (
              <Section title={t('tutor.newVocabulary')}>
                <Card padded={false}>
                  {r.newVocabulary.map((v, i) => (
                    <View key={i} style={{ flexDirection: 'row', justifyContent: 'space-between', padding: 12, gap: 12 }}>
                      <Text variant="bodyStrong" style={{ flex: 1 }}>{v.t}</Text>
                      <Text color="textMuted" style={{ flex: 1, textAlign: 'right' }}>{v.translation}</Text>
                    </View>
                  ))}
                </Card>
              </Section>
            ) : null}
          </>
        )}
      </QueryView>
    </Screen>
  );
}
