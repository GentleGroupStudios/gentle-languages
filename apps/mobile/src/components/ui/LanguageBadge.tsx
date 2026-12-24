import type { LanguageCode } from '@gentle/shared';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { LANGUAGES } from '@/config/languages';
import { useTheme } from '@/design/theme';
import { Text } from './Text';

/** Language identity without flags: ISO code tile + native name (languages are not countries). */
export function LanguageBadge({ code, showName = true, size = 'md' }: { code: LanguageCode; showName?: boolean; size?: 'sm' | 'md' | 'lg' }) {
  const { colors, radius } = useTheme();
  const { t } = useTranslation();
  const meta = LANGUAGES[code];
  const tile = size === 'lg' ? 48 : size === 'sm' ? 26 : 34;
  const tint = { en: colors.chart[2], de: colors.chart[0], tr: colors.chart[1], bs: colors.chart[4], es: colors.chart[6], fr: colors.chart[3] }[code];
  return (
    <View
      accessible
      accessibilityLabel={t('a11y.language', { name: meta.nativeName, code: code.toUpperCase() })}
      style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
      <View style={{ width: tile, height: tile, borderRadius: radius.sm, borderWidth: 1.5, borderColor: tint, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surface }}>
        <Text variant={size === 'lg' ? 'subheading' : 'caption'} style={{ fontWeight: '800', color: tint, letterSpacing: 0.5 }}>{code.toUpperCase()}</Text>
      </View>
      {showName ? <Text variant={size === 'lg' ? 'subheading' : 'bodyStrong'} lang={meta.locale}>{meta.nativeName}</Text> : null}
    </View>
  );
}

/** "Deutsch ← English" pair for a course (target from instruction). */
export function CoursePairBadge({ target, instruction }: { target: LanguageCode; instruction: LanguageCode }) {
  const { t } = useTranslation();
  return (
    <View accessible accessibilityLabel={t('course.pairLabel', { target: LANGUAGES[target].nativeName, instruction: LANGUAGES[instruction].nativeName })} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
      <LanguageBadge code={target} size="sm" />
      <Text color="textSubtle" variant="caption">{t('course.via', { language: LANGUAGES[instruction].nativeName })}</Text>
    </View>
  );
}
