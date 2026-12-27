import type { LanguageCode } from '@gentle/shared';
import { Flag } from '@gentlingo/brand/flags';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useUpdateSettings } from '@/api/hooks';
import { Card, Icon, Text } from '@/components/ui';
import { LANGUAGE_CODES, LANGUAGES } from '@/config/languages';
import { useTheme } from '@/design/theme';
import { usePreferences } from '@/stores/preferences';

interface ListProps {
  value: LanguageCode | null;
  onChange: (l: LanguageCode) => void;
  label: string;
  exclude?: LanguageCode[];
  /** One column of taller rows (tablet onboarding, where there is room). */
  large?: boolean;
  /** Two columns of compact tiles on every width (one-screen onboarding / welcome). */
  grid?: boolean;
}

/** Six large stamp-flag rows (flag + endonym). Two columns on wide screens unless large. */
export function FlagLanguageList({ value, onChange, label, exclude = [], large = false, grid = false }: ListProps) {
  const { colors } = useTheme();
  const { t } = useTranslation();
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={label} style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
      {LANGUAGE_CODES.filter((c) => !exclude.includes(c)).map((code) => {
        const selected = value === code;
        const meta = LANGUAGES[code];
        return (
          <Card
            key={code}
            onPress={() => onChange(code)}
            selected={selected}
            accessibilityLabel={t('a11y.language', { name: meta.nativeName, code: code.toUpperCase() })}
            padded={false}
            style={{ flexGrow: 1, flexBasis: grid ? '40%' : large ? '100%' : 260 }}
            testID={`lang-${code}`}>
            <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: grid ? 10 : large ? 12 : 7, paddingHorizontal: grid ? 10 : large ? 18 : 14, gap: grid ? 10 : large ? 18 : 14 }}>
              <Flag code={code} size={grid ? 34 : large ? 52 : 40} accessibilityLabel={null} />
              <Text variant={grid ? 'bodyStrong' : 'subheading'} lang={meta.locale} style={{ flex: 1 }} numberOfLines={1}>{meta.nativeName}</Text>
              {selected ? <Icon name="check" size={grid ? 18 : undefined} color={colors.primary} /> : null}
            </View>
          </Card>
        );
      })}
    </View>
  );
}

/**
 * Native-language chooser: the native language is the app language and the language of every explanation.
 * Choosing switches the UI at once (preferences → i18n) and is saved to the account settings when signed in.
 */
export function NativeLanguageChooser({ onChosen, label, large, grid }: { onChosen?: (l: LanguageCode) => void; label: string; large?: boolean; grid?: boolean }) {
  const value = usePreferences((s) => s.settings.interfaceLanguage);
  const update = useUpdateSettings();
  return (
    <FlagLanguageList
      label={label}
      large={large}
      grid={grid}
      value={value}
      onChange={(l) => {
        if (l !== value) update.mutate({ interfaceLanguage: l });
        onChosen?.(l);
      }}
    />
  );
}

/** "Learn any of these from X": the other five flags in a row with a short line, so every pair is visibly on offer. */
export function AllPairsNote({ from, text }: { from: LanguageCode | null; text: string }) {
  const { colors, radius } = useTheme();
  const codes = LANGUAGE_CODES.filter((c) => c !== from);
  return (
    <View style={{ gap: 8, padding: 12, borderRadius: radius.lg, borderWidth: 1, borderStyle: 'dashed', borderColor: colors.borderStrong, backgroundColor: colors.surfaceAlt }}>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        {codes.map((c) => <Flag key={c} code={c} size={30} accessibilityLabel={null} />)}
      </View>
      <Text variant="callout" color="textMuted">{text}</Text>
    </View>
  );
}
