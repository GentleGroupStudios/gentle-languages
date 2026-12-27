import type { CefrLevel, GrammarTopicSummaryDto } from '@gentle/shared';
import { useQuery } from '@tanstack/react-query';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { PageIntro } from '@/components/brand';
import { api } from '@/api';
import { useActiveCourse } from '@/api/hooks';
import { Chip, EmptyState, Icon, ListGroup, ListRow, QueryView, Screen, Text, TextField } from '@/components/ui';
import { CEFR_LEVELS } from '@/config/languages';
import { useTheme } from '@/design/theme';

export default function GrammarLibrary() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const { courseId } = useActiveCourse();
  const [level, setLevel] = useState<CefrLevel | undefined>();
  const [query, setQuery] = useState('');
  const [debounced, setDebounced] = useState('');
  useEffect(() => {
    const id = setTimeout(() => setDebounced(query.trim()), 300);
    return () => clearTimeout(id);
  }, [query]);
  const q = useQuery({ queryKey: ['grammar', courseId, level, debounced], enabled: !!courseId, queryFn: ({ signal }) => api.grammar.list(courseId!, { level, q: debounced || undefined }, signal) });

  const grouped = (list: GrammarTopicSummaryDto[]) => {
    const m = new Map<string, GrammarTopicSummaryDto[]>();
    for (const g of list) m.set(`${g.level} · ${g.category}`, [...(m.get(`${g.level} · ${g.category}`) ?? []), g]);
    return [...m.entries()];
  };

  return (
    <Screen back title={t('grammar.title')}>
      <PageIntro art="spot-map" lead={t('explore.grammarSub')} />
      <TextField label={t('grammar.search')} hideLabel placeholder={t('grammar.search')} icon="search" value={query} onChangeText={setQuery} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
        {CEFR_LEVELS.map((l) => <Chip key={l} label={l} selected={level === l} onPress={() => setLevel(level === l ? undefined : l)} />)}
      </ScrollView>
      <QueryView query={q} isEmpty={(d) => d.length === 0} empty={<EmptyState icon="layers" title={t('grammar.emptyTitle')} message={t('grammar.emptyBody')} />}>
        {(list) => (
          <View style={{ gap: 16 }}>
            {grouped(list).map(([group, topics]) => (
              <View key={group} style={{ gap: 8 }}>
                <Text variant="overline" color="textMuted">{group}</Text>
                <ListGroup>
                  {topics.map((g) => (
                    <ListRow key={g.id} title={g.title} onPress={() => router.push({ pathname: '/grammar/[id]', params: { id: g.id } })} right={g.mastered ? <Icon name="check" size={18} color={colors.success} accessibilityLabel={t('grammar.mastered')} /> : undefined} />
                  ))}
                </ListGroup>
              </View>
            ))}
          </View>
        )}
      </QueryView>
    </Screen>
  );
}
