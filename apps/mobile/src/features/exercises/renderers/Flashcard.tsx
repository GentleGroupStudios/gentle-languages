import { useEffect, useState } from 'react';
import { Pressable, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { Button, Text } from '@/components/ui';
import { focusRing, type InteractionState } from '@/components/ui/focus';
import { LANGUAGES } from '@/config/languages';
import { useTheme } from '@/design/theme';
import { motion } from '@/design/tokens';
import { formatIpa } from '@/lib/text';
import { AudioButton } from '../parts/AudioButton';
import type { ExerciseOf, RendererProps } from '../types';

export function FlashcardRenderer({ exercise, onSubmit, locked }: RendererProps<ExerciseOf<'flashcard'>>) {
  const { t } = useTranslation();
  const { colors, radius, reducedMotion, elevation } = useTheme();
  const d = exercise.data;
  const [flipped, setFlipped] = useState(false);
  const rot = useSharedValue(0);
  // The player keys renderers by item, so a new card always mounts unflipped.
  useEffect(() => {
    rot.set(reducedMotion ? (flipped ? 180 : 0) : withTiming(flipped ? 180 : 0, { duration: motion.slow }));
  }, [flipped, reducedMotion, rot]);
  const front = useAnimatedStyle(() => ({ transform: [{ perspective: 900 }, { rotateY: `${rot.value}deg` }], opacity: rot.value < 90 ? 1 : 0 }));
  const back = useAnimatedStyle(() => ({ transform: [{ perspective: 900 }, { rotateY: `${rot.value - 180}deg` }], opacity: rot.value >= 90 ? 1 : 0 }));
  const tLocale = LANGUAGES[exercise.targetLanguage].locale;
  const genderLabel = d.gender ? t(`grammar.gender.${d.gender}`) : null;
  const face = { position: 'absolute' as const, inset: 0, backgroundColor: colors.surface, borderRadius: radius.xl, borderWidth: 1, borderColor: colors.border, padding: 24, alignItems: 'center' as const, justifyContent: 'center' as const, gap: 10, backfaceVisibility: 'hidden' as const };

  return (
    <View style={{ gap: 16 }}>
      <Pressable
        onPress={() => setFlipped((f) => !f)}
        accessibilityRole="button"
        accessibilityLabel={flipped ? `${d.back}. ${t('flashcards.tapToFlipBack')}` : `${d.front}. ${t('flashcards.tapToReveal')}`}
        style={(s) => [{ height: 280 }, focusRing(s as InteractionState, colors, radius.xl)]}>
        <Animated.View style={[face, elevation.mid, front]}>
          <Text variant="display" align="center" lang={tLocale}>{d.front}</Text>
          {genderLabel || d.plural ? <Text color="textMuted" align="center">{[genderLabel, d.plural ? `${t('vocab.plural')}: ${d.plural}` : null].filter(Boolean).join(' · ')}</Text> : null}
          {formatIpa(d.ipa) ? <Text color="textSubtle" variant="callout">{formatIpa(d.ipa)}</Text> : null}
          <Text variant="caption" color="textSubtle" style={{ position: 'absolute', bottom: 16 }}>{t('flashcards.tapToReveal')}</Text>
        </Animated.View>
        <Animated.View style={[face, elevation.mid, back]}>
          <Text variant="title" align="center">{d.back}</Text>
          {d.example ? <Text variant="callout" align="center" lang={tLocale} style={{ fontStyle: 'italic' }}>{d.example}</Text> : null}
          {d.exampleTranslation ? <Text variant="caption" align="center" color="textMuted">{d.exampleTranslation}</Text> : null}
        </Animated.View>
      </Pressable>
      <View style={{ alignItems: 'center' }}>
        <AudioButton text={d.front} lang={exercise.targetLanguage} url={exercise.audio?.url} autoPlay />
      </View>
      {flipped && !locked ? (
        <View style={{ gap: 8 }}>
          <Text variant="caption" color="textMuted" align="center">{t('flashcards.howWell')}</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {([1, 2, 3, 4] as const).map((r) => (
              <Button key={r} label={t(`flashcards.rating.${r}`)} variant={r === 1 ? 'secondary' : r === 4 ? 'primary' : 'soft'} style={{ flex: 1, minWidth: 120 }} onPress={() => onSubmit({ kind: 'flashcard', rating: r })} />
            ))}
          </View>
        </View>
      ) : !locked ? (
        <Button label={t('flashcards.reveal')} onPress={() => setFlipped(true)} variant="soft" />
      ) : null}
    </View>
  );
}
