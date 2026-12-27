import { Fragment } from 'react';
import { Linking, Text as RNText, View } from 'react-native';

import { Text } from '@/components/ui';
import { useTheme } from '@/design/theme';
import { fonts } from '@/design/tokens';

import { type InlineNode, parseInline, parseMarkdown } from './markdownParse';

export { parseInline, parseMarkdown };

function InlineNodes({ nodes, color, bold, italic, strike, display }: { nodes: InlineNode[]; color?: string; bold?: boolean; italic?: boolean; strike?: boolean; display?: boolean }) {
  const { colors } = useTheme();
  return (
    <>
      {nodes.map((n, k) => {
        if (typeof n === 'string') return <Fragment key={k}>{n}</Fragment>;
        // Spans use the plain RN Text so they inherit the parent's variant (size, colour, line height).
        if (n.t === 'code') return <RNText key={k} style={{ fontFamily: fonts.mono, backgroundColor: colors.surfaceAlt }}>{n.text}</RNText>;
        if (n.t === 'link') return <RNText key={k} style={{ color: colors.primary, textDecorationLine: 'underline' }} accessibilityRole="link" onPress={() => Linking.openURL(n.url)}>{n.label}</RNText>;
        const b = bold || n.t === 'b';
        const it = italic || n.t === 'i';
        const st = strike || n.t === 's';
        return (
          <RNText key={k} style={{ color: color ? ((colors as unknown as Record<string, string>)[color] ?? color) : undefined, fontFamily: b && !display ? fonts.bodyBold : undefined, fontStyle: it ? 'italic' : undefined, textDecorationLine: st ? 'line-through' : undefined }}>
            <InlineNodes nodes={n.children} color={color} bold={b} italic={it} strike={st} display={display} />
          </RNText>
        );
      })}
    </>
  );
}

/** Bold spans switch to the bold Figtree face (never fontWeight); inside Young Serif headings (`display`) they keep the serif. */
function Inline({ text, color, display }: { text: string; color?: string; display?: boolean }) {
  return <InlineNodes nodes={parseInline(text)} color={color} display={display} />;
}

/** Inline Markdown (bold, italic, strike, code, links) inside a parent <Text>, for short texts such as grammar summaries. */
export function InlineMarkdown({ text, color }: { text: string; color?: string }) {
  return <Inline text={text} color={color} />;
}

/**
 * Small, dependency-free Markdown renderer for grammar explanations and legal documents.
 * Supports: # headings, paragraphs, **bold**, *italic*, ~~strike~~ (also nested, CommonMark rules), `code`,
 * [links](url), - / 1. lists, > quotes, tables, ---.
 */
export function Markdown({ source, lang }: { source: string; lang?: string }) {
  const { colors, radius } = useTheme();
  const blocks = parseMarkdown(source);
  return (
    <View style={{ gap: 12 }}>
      {blocks.map((b, i) => {
        switch (b.k) {
          case 'h':
            return <Text key={i} variant={b.level <= 1 ? 'title' : b.level === 2 ? 'heading' : 'subheading'} accessibilityRole="header" lang={lang} style={{ marginTop: i ? 8 : 0 }}><Inline text={b.text} display /></Text>;
          case 'p':
            return <Text key={i} lang={lang} style={{ lineHeight: 25 }}><Inline text={b.text} /></Text>;
          case 'ul':
          case 'ol':
            return (
              <View key={i} style={{ gap: 6 }} accessibilityRole="list">
                {b.items.map((it, j) => (
                  <View key={j} style={{ flexDirection: 'row', gap: 8 }}>
                    <Text color="textMuted" style={{ minWidth: 18 }}>{b.k === 'ul' ? '•' : `${j + 1}.`}</Text>
                    <Text style={{ flex: 1 }} lang={lang}><Inline text={it} /></Text>
                  </View>
                ))}
              </View>
            );
          case 'quote':
            return <View key={i} style={{ borderLeftWidth: 3, borderLeftColor: colors.primary, paddingLeft: 12 }}><Text color="textMuted" lang={lang}><Inline text={b.text} /></Text></View>;
          case 'hr':
            return <View key={i} style={{ height: 1, backgroundColor: colors.border, marginVertical: 4 }} />;
          case 'code':
            return <View key={i} style={{ backgroundColor: colors.surfaceAlt, borderRadius: radius.sm, padding: 12 }}><Text style={{ fontFamily: fonts.mono }}>{b.text}</Text></View>;
          case 'table':
            return (
              <View key={i} style={{ borderWidth: 1, borderColor: colors.border, borderRadius: radius.sm, overflow: 'hidden' }}>
                {b.rows.map((r, ri) => (
                  <View key={ri} style={{ flexDirection: 'row', backgroundColor: ri === 0 ? colors.surfaceAlt : colors.surface, borderTopWidth: ri ? 1 : 0, borderTopColor: colors.border }}>
                    {r.map((c, ci) => (
                      <Text key={ci} lang={lang} style={{ flex: 1, padding: 8, fontFamily: ri === 0 ? fonts.bodyBold : fonts.body }} variant="callout"><Inline text={c} /></Text>
                    ))}
                  </View>
                ))}
              </View>
            );
          default:
            return null;
        }
      })}
    </View>
  );
}
