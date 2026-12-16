import type { ExerciseDto } from '@gentle/shared';
import { exerciseTypeInfo } from '@gentle/shared';
import { Image } from 'expo-image';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Text } from '@/components/ui';
import { LANGUAGES } from '@/config/languages';
import { env } from '@/config/env';
import { useTheme } from '@/design/theme';
import { AudioButton } from './AudioButton';

export const imageUri = (src: string) => (/^https?:|^data:|^file:/.test(src) ? src : `${env.apiUrl}${src.startsWith('/') ? '' : '/'}${src}`);

/** Instruction line (server text or i18n default per type), optional stimulus audio and image. */
export function ExercisePrompt({ exercise }: { exercise: ExerciseDto }) {
  const { t } = useTranslation();
  const { radius, colors } = useTheme();
  const info = exerciseTypeInfo(exercise.type);
  const instruction = exercise.instruction ?? t(`exercise.instruction.${exercise.type}`);
  return (
    <View style={{ gap: 14 }}>
      <Text variant="heading" accessibilityRole="header">{instruction}</Text>
      {exercise.audio && (info?.audioPrompt || exercise.archetype === 'speak') ? (
        <AudioButton text={exercise.audio.text} lang={exercise.audio.lang} url={exercise.audio.url} size="lg" showSlow label={t('audio.playPrompt')} />
      ) : null}
      {exercise.image ? (
        <Image
          source={{ uri: imageUri(exercise.image) }}
          style={{ width: '100%', aspectRatio: 16 / 10, borderRadius: radius.lg, backgroundColor: colors.surfaceAlt }}
          contentFit="cover"
          accessibilityLabel={t('exercise.imageLabel')}
          accessible
        />
      ) : null}
      {exercise.hint ? (
        <Text variant="callout" color="textMuted" lang={LANGUAGES[exercise.instructionLanguage].locale}>
          {t('exercise.hint')}: {exercise.hint}
        </Text>
      ) : null}
    </View>
  );
}
