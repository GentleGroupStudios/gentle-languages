import type { LanguageCode } from '@gentle/shared';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Flag } from '@gentlingo/brand/flags';

import { LANGUAGES } from '@/config/languages';
import { Text } from './Text';

/** Language identity: the language's stamp flag + native name (the name always comes with the flag). */
export function LanguageBadge({ code, showName = true, size = 'md' }: { code: LanguageCode; showName?: boolean; size?: 'sm' | 'md' | 'lg' }) {
  const { t } = useTranslation();
  const meta = LANGUAGES[code];
  const flag = size === 'lg' ? 52 : size === 'sm' ? 30 : 38;
  return (
    <View
      accessible
      accessibilityLabel={t('a11y.language', { name: meta.nativeName, code: code.toUpperCase() })}
      style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
      <Flag code={code} size={flag} accessibilityLabel={null} />
      {showName ? <Text variant={size === 'lg' ? 'subheading' : 'bodyStrong'} lang={meta.locale}>{meta.nativeName}</Text> : null}
    </View>
  );
}

/**
 * Compact course pair: target flag + name, then a small flag of the language it is taught from.
 * No "via …" sentence on screen (it crowded headers); the full pair is the accessibility label.
 */
export function CoursePairBadge({ target, instruction, showInstruction = true, showName = true }: { target: LanguageCode; instruction: LanguageCode; showInstruction?: boolean; showName?: boolean }) {
  const { t } = useTranslation();
  return (
    <View accessible accessibilityLabel={t('course.pairLabel', { target: LANGUAGES[target].nativeName, instruction: LANGUAGES[instruction].nativeName })} style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flexShrink: 1 }}>
      <Flag code={target} size={30} accessibilityLabel={null} />
      {showName ? <Text variant="bodyStrong" numberOfLines={1} lang={LANGUAGES[target].locale} style={{ flexShrink: 1 }}>{LANGUAGES[target].nativeName}</Text> : null}
      {showInstruction ? (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3, opacity: 0.8 }}>
          <Text color="textSubtle" variant="caption">·</Text>
          <Flag code={instruction} size={20} accessibilityLabel={null} />
        </View>
      ) : null}
    </View>
  );
}
