import type { LanguageCode } from '@gentle/shared';
import { View } from 'react-native';

import { Card, Icon, LanguageBadge } from '@/components/ui';
import { LANGUAGE_CODES } from '@/config/languages';
import { useTheme } from '@/design/theme';

interface Props {
  value: LanguageCode | null;
  onChange: (l: LanguageCode) => void;
  label: string;
  exclude?: LanguageCode[];
  compact?: boolean;
}

/** Radio list of languages: stamp flag + native name (via LanguageBadge). */
export function LanguagePicker({ value, onChange, label, exclude = [], compact }: Props) {
  const { colors } = useTheme();
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={label} style={compact ? { flexDirection: 'row', flexWrap: 'wrap', gap: 8 } : { gap: 10 }}>
      {LANGUAGE_CODES.filter((c) => !exclude.includes(c)).map((code) => {
        const selected = value === code;
        return (
          <Card key={code} onPress={() => onChange(code)} selected={selected} accessibilityLabel={code} padded={false} style={compact ? { flexGrow: 1, minWidth: 140 } : undefined} testID={`lang-${code}`}>
            <View style={{ flexDirection: 'row', alignItems: 'center', padding: 14, gap: 10 }} accessibilityState={{ checked: selected }}>
              <View style={{ flex: 1 }}><LanguageBadge code={code} /></View>
              {selected ? <Icon name="check" color={colors.primary} /> : null}
            </View>
          </Card>
        );
      })}
    </View>
  );
}
