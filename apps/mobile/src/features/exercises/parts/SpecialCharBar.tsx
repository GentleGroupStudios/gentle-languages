import type { LanguageCode } from '@gentle/shared';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useLanguages } from '@/api/hooks';
import { IconButton, Text } from '@/components/ui';
import { focusRing, type InteractionState } from '@/components/ui/focus';
import { LANGUAGES } from '@/config/languages';
import { useTheme } from '@/design/theme';
import { minTouch } from '@/design/tokens';

/** Characters come from the server LanguageDto (fallback: static config) — never hardcoded per screen. */
export function useSpecialCharacters(lang: LanguageCode): string[] {
  const { data } = useLanguages();
  const fromServer = data?.find((l) => l.code === lang)?.specialCharacters;
  const chars = fromServer?.length ? fromServer : LANGUAGES[lang].specialCharacters;
  // lowercase set; upper-case variants come from the shift toggle
  return [...new Set(chars.filter((c) => c === c.toLocaleLowerCase(LANGUAGES[lang].locale) || c === 'İ'))];
}

export function SpecialCharBar({ lang, onInsert }: { lang: LanguageCode; onInsert: (ch: string) => void }) {
  const { t } = useTranslation();
  const { colors, radius } = useTheme();
  const chars = useSpecialCharacters(lang);
  const [upper, setUpper] = useState(false);
  if (!chars.length) return null;
  const locale = LANGUAGES[lang].locale;
  const shown = chars.map((c) => (upper && c !== 'İ' ? (c === 'dž' ? 'Dž' : c.toLocaleUpperCase(locale)) : c)).filter((c, i, a) => a.indexOf(c) === i);
  return (
    <View accessibilityRole="toolbar" accessibilityLabel={t('exercise.specialChars')} style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
      <IconButton icon="chevronUp" label={upper ? t('exercise.lowercase') : t('exercise.uppercase')} selected={upper} onPress={() => setUpper((u) => !u)} variant={upper ? 'filled' : 'plain'} size={18} />
      <ScrollView horizontal keyboardShouldPersistTaps="always" showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {shown.map((c) => (
          <Pressable
            key={c}
            onPress={() => onInsert(c)}
            accessibilityRole="button"
            accessibilityLabel={t('exercise.insertChar', { char: c })}
            {...({ focusable: true } as object)}
            style={(s) => [{ minWidth: minTouch, minHeight: minTouch, paddingHorizontal: 8, borderRadius: radius.sm, backgroundColor: (s as InteractionState).pressed ? colors.primarySoft : colors.surfaceAlt, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.border }, focusRing(s as InteractionState, colors, radius.sm)]}>
            <Text variant="subheading" lang={locale}>{c}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

/** Insert text at a selection inside a string. */
export function insertAt(value: string, sel: { start: number; end: number } | null, ch: string) {
  const start = sel?.start ?? value.length;
  const end = sel?.end ?? value.length;
  return { value: value.slice(0, start) + ch + value.slice(end), cursor: start + ch.length };
}
