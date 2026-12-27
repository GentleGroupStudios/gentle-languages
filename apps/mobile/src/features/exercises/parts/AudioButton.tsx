import type { LanguageCode } from '@gentle/shared';
import { useEffect } from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { IconButton, Text } from '@/components/ui';
import { useTheme } from '@/design/theme';
import { playAudio, stopAudio, usePlayback } from '@/features/audio/speech';
import { usePreferences } from '@/stores/preferences';

interface Props {
  text: string;
  lang: LanguageCode;
  url?: string | null;
  size?: 'sm' | 'lg';
  showSlow?: boolean;
  label?: string;
  /** play once when the exercise opens, if "Play audio automatically" is on in Settings → Audio */
  autoPlay?: boolean;
}

/** Play / slow-play target-language audio (content URL → server TTS → device TTS). */
export function AudioButton({ text, lang, url, size = 'sm', showSlow, label, autoPlay }: Props) {
  const { t } = useTranslation();
  const { colors, radius } = useTheme();
  const key = `${lang}:${text}`;
  const autoplaySetting = usePreferences((s) => s.settings.autoplayAudio);
  useEffect(() => {
    if (!autoPlay || !autoplaySetting) return undefined;
    // short delay: let the screen transition finish first
    const id = setTimeout(() => void playAudio({ text, lang, url }, { key }), 350);
    return () => clearTimeout(id);
  }, [autoPlay, autoplaySetting, text, lang, url, key]);
  const playing = usePlayback((s) => s.playingKey === key || s.playingKey === `${key}:slow`);
  if (size === 'lg') {
    return (
      <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center', justifyContent: 'center' }}>
        <IconButton
          icon={playing ? 'stop' : 'volume'}
          label={playing ? t('audio.stop') : (label ?? t('audio.play'))}
          variant="filled"
          size={32}
          style={{ width: 76, height: 76, borderRadius: radius.pill }}
          onPress={() => (playing ? stopAudio() : playAudio({ text, lang, url }, { key }))}
        />
        {showSlow ? (
          <IconButton icon="slow" label={t('audio.playSlow')} variant="soft" size={24} style={{ width: 56, height: 56 }} onPress={() => playAudio({ text, lang, url }, { slow: true, key: `${key}:slow` })} />
        ) : null}
        {playing ? <Text variant="caption" color="textMuted" accessibilityLiveRegion="polite">{t('audio.playing')}</Text> : null}
      </View>
    );
  }
  return (
    <IconButton
      icon={playing ? 'stop' : 'volume'}
      label={playing ? t('audio.stop') : (label ?? t('audio.playText', { text }))}
      variant="soft"
      size={18}
      color={colors.primary}
      onPress={() => (playing ? stopAudio() : playAudio({ text, lang, url }, { key }))}
    />
  );
}
