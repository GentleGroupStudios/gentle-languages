import { useQuery } from '@tanstack/react-query';
import { useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { api } from '@/api';
import { useLang } from '@/api/hooks';
import { Markdown } from '@/components/shared/Markdown';
import { Chip, EmptyState, Notice, QueryView, Screen, Text } from '@/components/ui';
import { formatDate } from '@/i18n/format';

/** Terms / privacy policy served by GET /legal/{doc}; drafts are clearly badged. */
export default function LegalDocument() {
  const { t } = useTranslation();
  const lang = useLang();
  const { doc } = useLocalSearchParams<{ doc: string }>();
  const valid = doc === 'privacy' || doc === 'terms';
  const q = useQuery({ queryKey: ['legal', doc, lang], enabled: valid, queryFn: ({ signal }) => api.legal(doc as 'privacy' | 'terms', lang, signal) });
  return (
    <Screen title={valid ? t(`legal.${doc}`) : t('errors.notFoundTitle')} back>
      {!valid ? (
        <EmptyState icon="search" title={t('errors.notFoundTitle')} />
      ) : (
        <QueryView query={q}>
          {(d) => (
            <View style={{ gap: 14 }}>
              <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                {d.draft ? <Chip label={t('legal.draft')} tone="warning" icon="alert" /> : null}
                <Text variant="caption" color="textMuted">{t('legal.version', { version: d.version, date: formatDate(d.updatedAt, lang) })}</Text>
              </View>
              {d.draft ? <Notice tone="warning" message={t('legal.draftNotice')} /> : null}
              {d.language !== lang ? <Notice tone="info" message={t('legal.otherLanguage')} /> : null}
              <Markdown source={d.markdown} />
            </View>
          )}
        </QueryView>
      )}
    </Screen>
  );
}
