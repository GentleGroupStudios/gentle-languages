import type { DictionaryEntryDto } from '@gentle/shared';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { ScrollView, View, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { api } from '@/api';
import { useActiveCourse, useFavoriteWord } from '@/api/hooks';
import {
  BottomSheet, Button, Card, Chip, IconButton, Notice, ProgressBar, QueryView, ScreenHeader, Section, SwitchRow, Text, toast,
} from '@/components/ui';
import { LANGUAGES } from '@/config/languages';
import { useTheme } from '@/design/theme';
import { maxContentWidth } from '@/design/tokens';
import { playAudio, stopAudio, usePlayback } from '@/features/audio/speech';
import { OptionButton } from '@/features/exercises/parts/OptionButton';
import { useIsOnline } from '@/features/offline';
import { saveLibraryProgress } from '@/features/offline/libraryProgress';
import { usePreferences } from '@/stores/preferences';

const WORD = /(\p{L}[\p{L}\p{M}'’-]*)/u;

/** Reader: adjustable font, tap a word for its glossary translation, save words, parallel translation, narration, bookmarks, progress. */
export default function Reader() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const qc = useQueryClient();
  const online = useIsOnline();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { courseId, target, instruction } = useActiveCourse();
  const fontSize = usePreferences((s) => s.readerFontSize);
  const showTranslation = usePreferences((s) => s.readerShowTranslation);
  const setReader = usePreferences((s) => s.setReader);
  const favorite = useFavoriteWord();
  const q = useQuery({ queryKey: ['library', 'reading', id, courseId], enabled: !!id && !!courseId, queryFn: ({ signal }) => api.library.reading(id!, courseId!, signal) });
  const [word, setWord] = useState<string | null>(null);
  const [lookup, setLookup] = useState<{ loading: boolean; entries: DictionaryEntryDto[]; gloss: string | null }>({ loading: false, entries: [], gloss: null });
  const [bookmarked, setBookmarked] = useState(false);
  const [narrating, setNarrating] = useState(false);
  const narrateCancel = useRef(false);
  const maxPercent = useRef(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const playingKey = usePlayback((s) => s.playingKey);
  const locale = target ? LANGUAGES[target].locale : undefined;
  const r = q.data;

  useEffect(() => () => {
    narrateCancel.current = true;
    void stopAudio();
    if (id && maxPercent.current > 0) void saveLibraryProgress(id, { percent: Math.round(maxPercent.current), completed: maxPercent.current >= 98 }).catch(() => {});
  }, [id]);

  const paragraphs = (r?.text ?? '').split(/\n{2,}|\n/).map((p) => p.trim()).filter(Boolean);
  const translations = (r?.translation ?? '').split(/\n{2,}|\n/).map((p) => p.trim()).filter(Boolean);

  const openWord = async (w: string) => {
    if (!target || !instruction) return;
    setWord(w);
    const norm = w.toLocaleLowerCase(locale);
    const gloss = r?.glossary.find((g) => g.t.toLocaleLowerCase(locale) === norm) ?? r?.glossary.find((g) => g.t.toLocaleLowerCase(locale).split(/\s+/).includes(norm));
    setLookup({ loading: online, entries: [], gloss: gloss?.translation ?? null });
    if (!online) return;
    try {
      const entries = await api.dictionary(target, instruction, w);
      setLookup({ loading: false, entries, gloss: gloss?.translation ?? null });
    } catch {
      setLookup((l) => ({ ...l, loading: false }));
    }
  };

  const narrate = async () => {
    if (!target) return;
    if (narrating) {
      narrateCancel.current = true;
      setNarrating(false);
      await stopAudio();
      return;
    }
    narrateCancel.current = false;
    setNarrating(true);
    for (const p of paragraphs) {
      if (narrateCancel.current) break;
      await playAudio({ text: p, lang: target }, { key: `narrate:${p.slice(0, 20)}` });
      // URL playback resolves immediately; wait until playback ends
      while (!narrateCancel.current && usePlayback.getState().playingKey) await new Promise((res) => setTimeout(res, 250));
    }
    setNarrating(false);
  };

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { contentOffset, layoutMeasurement, contentSize } = e.nativeEvent;
    const pct = contentSize.height <= layoutMeasurement.height ? 100 : ((contentOffset.y + layoutMeasurement.height) / contentSize.height) * 100;
    maxPercent.current = Math.max(maxPercent.current, Math.min(100, pct));
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background, paddingTop: insets.top }}>
      <View style={{ width: '100%', maxWidth: maxContentWidth, alignSelf: 'center' }}>
        <ScreenHeader
          back
          title={r?.title ?? t('library.reading')}
          right={
            <View style={{ flexDirection: 'row' }}>
              <IconButton icon={narrating ? 'stop' : 'volume'} label={narrating ? t('reader.stopNarration') : t('reader.narrate')} onPress={narrate} disabled={!r} />
              <IconButton
                icon="bookmark"
                filled={bookmarked}
                selected={bookmarked}
                label={bookmarked ? t('lesson.removeBookmark') : t('lesson.bookmark')}
                onPress={async () => {
                  const next = !bookmarked;
                  setBookmarked(next);
                  await saveLibraryProgress(id!, { percent: Math.round(maxPercent.current), completed: false, bookmarked: next }).catch(() => setBookmarked(!next));
                  void qc.invalidateQueries({ queryKey: ['library'] });
                }}
              />
            </View>
          }
        />
      </View>
      <ScrollView onScroll={onScroll} scrollEventThrottle={250} contentContainerStyle={{ padding: 20, gap: 16, width: '100%', maxWidth: maxContentWidth, alignSelf: 'center', paddingBottom: insets.bottom + 40 }}>
        <QueryView query={q}>
          {(rd) => (
            <>
              <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                <Chip size="sm" label={t(`library.genre.${rd.genre}`, { defaultValue: rd.genre })} />
                <Chip size="sm" icon="clock" label={t('common.minutesShort', { count: rd.estimatedMinutes })} />
                <Chip size="sm" label={t('reader.words', { count: rd.wordCount })} />
              </View>
              <Card padded={false}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8 }}>
                  <Text variant="caption" color="textMuted" style={{ paddingLeft: 8 }}>{t('reader.fontSize')}</Text>
                  <View style={{ flexDirection: 'row' }}>
                    <IconButton icon="minus" label={t('reader.smaller')} onPress={() => setReader({ readerFontSize: Math.max(14, fontSize - 2) })} disabled={fontSize <= 14} />
                    <IconButton icon="plus" label={t('reader.larger')} onPress={() => setReader({ readerFontSize: Math.min(30, fontSize + 2) })} disabled={fontSize >= 30} />
                  </View>
                </View>
                {rd.translation ? <SwitchRow title={t('reader.parallel')} value={showTranslation} onValueChange={(v) => setReader({ readerShowTranslation: v })} icon="translate" /> : null}
              </Card>
              <Text variant="caption" color="textSubtle">{t('reader.tapHint')}</Text>
              {paragraphs.map((p, i) => (
                <View key={i} style={{ gap: 6 }}>
                  <Text lang={locale} style={{ fontSize, lineHeight: Math.round(fontSize * 1.6), fontFamily: undefined }} accessibilityHint={t('reader.paragraphHint')}>
                    {p.split(WORD).map((tok, k) =>
                      WORD.test(tok) ? (
                        <Text key={k} lang={locale} onPress={() => openWord(tok)} style={{ fontSize, lineHeight: Math.round(fontSize * 1.6), color: word === tok ? colors.primary : colors.text }} suppressHighlighting={false}>
                          {tok}
                        </Text>
                      ) : (
                        tok
                      ),
                    )}
                  </Text>
                  {showTranslation && translations[i] ? <Text color="textMuted" style={{ fontSize: fontSize * 0.85, lineHeight: Math.round(fontSize * 1.35) }}>{translations[i]}</Text> : null}
                </View>
              ))}
              {narrating && playingKey ? <ProgressBar value={1} label={t('reader.narrating')} height={3} /> : null}
              {rd.glossary.length ? (
                <Section title={t('reader.glossary')}>
                  <Card padded={false}>
                    {rd.glossary.map((g, i) => (
                      <View key={i} style={{ flexDirection: 'row', padding: 12, gap: 10, borderTopWidth: i ? 1 : 0, borderTopColor: colors.border }}>
                        <Text lang={locale} variant="bodyStrong" style={{ flex: 1 }}>{g.t}</Text>
                        <Text color="textMuted" style={{ flex: 1 }}>{g.translation}</Text>
                      </View>
                    ))}
                  </Card>
                </Section>
              ) : null}
              {rd.questions.length ? (
                <Section title={t('reader.questions')}>
                  {rd.questions.map((qq, qi) => (
                    <View key={qi} style={{ gap: 8 }}>
                      <Text variant="bodyStrong">{qi + 1}. {qq.question}</Text>
                      {qq.options.map((o, oi) => {
                        const chosen = answers[qi];
                        const state = chosen === undefined ? 'idle' : oi === qq.correct ? (chosen === oi ? 'correct' : 'missed') : chosen === oi ? 'wrong' : 'dimmed';
                        return <OptionButton key={oi} label={o} state={state} onPress={() => setAnswers((a) => ({ ...a, [qi]: oi }))} disabled={chosen !== undefined} />;
                      })}
                      {answers[qi] !== undefined && qq.explanation ? <Text variant="caption" color="textMuted">{qq.explanation}</Text> : null}
                    </View>
                  ))}
                </Section>
              ) : null}
              <Button
                label={t('library.markCompleted')}
                icon="check"
                onPress={async () => {
                  maxPercent.current = 100;
                  await saveLibraryProgress(id!, { percent: 100, completed: true }).catch(() => {});
                  void qc.invalidateQueries({ queryKey: ['library'] });
                  toast(t('library.completedToast'), 'success');
                }}
              />
            </>
          )}
        </QueryView>
      </ScrollView>
      <BottomSheet visible={!!word} onDismiss={() => setWord(null)} title={word ?? ''}>
        {word && target ? <Button size="sm" variant="secondary" icon="volume" label={t('audio.play')} onPress={() => playAudio({ text: word, lang: target })} style={{ alignSelf: 'flex-start' }} /> : null}
        {lookup.gloss ? <Card tone="primary"><Text variant="overline" color="primary">{t('reader.inThisText')}</Text><Text variant="heading">{lookup.gloss}</Text></Card> : null}
        {lookup.loading ? <Text color="textMuted">{t('common.loading')}</Text> : null}
        {lookup.entries.slice(0, 3).map((e) => (
          <Card key={e.vocabularyId}>
            <Text variant="bodyStrong" lang={locale}>{e.text} <Text variant="caption" color="textMuted">{e.pos} · {e.level}</Text></Text>
            {e.meanings.map((m, i) => <Text key={i}>• {m.translation}{m.alternatives.length ? ` (${m.alternatives.join(', ')})` : ''}</Text>)}
            <Button size="sm" variant="soft" icon="heart" label={t('reader.saveWord')} style={{ alignSelf: 'flex-start', marginTop: 8 }} onPress={() => favorite.mutate({ vocabularyId: e.vocabularyId, on: true }, { onSuccess: () => toast(t('reader.saved'), 'success') })} />
          </Card>
        ))}
        {!lookup.loading && !lookup.gloss && !lookup.entries.length ? <Notice tone="info" message={online ? t('reader.noTranslation') : t('reader.offlineLookup')} /> : null}
      </BottomSheet>
    </View>
  );
}
