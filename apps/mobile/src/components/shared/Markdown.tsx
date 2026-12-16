import { Fragment, type ReactNode } from 'react';
import { Linking, View } from 'react-native';

import { Text } from '@/components/ui';
import { useTheme } from '@/design/theme';
import { fonts } from '@/design/tokens';

/**
 * Small, dependency-free Markdown renderer for grammar explanations and legal documents.
 * Supports: # headings, paragraphs, **bold**, *italic*, `code`, [links](url), - / 1. lists, > quotes, tables, ---.
 */
type Block =
  | { k: 'h'; level: number; text: string }
  | { k: 'p'; text: string }
  | { k: 'ul' | 'ol'; items: string[] }
  | { k: 'quote'; text: string }
  | { k: 'hr' }
  | { k: 'table'; rows: string[][] }
  | { k: 'code'; text: string };

export function parseMarkdown(src: string): Block[] {
  const lines = src.replace(/\r\n/g, '\n').split('\n');
  const out: Block[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    if (line.startsWith('```')) {
      const buf: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) buf.push(lines[i++]);
      i++;
      out.push({ k: 'code', text: buf.join('\n') });
      continue;
    }
    const h = /^(#{1,6})\s+(.*)$/.exec(line);
    if (h) { out.push({ k: 'h', level: h[1].length, text: h[2] }); i++; continue; }
    if (/^(-{3,}|\*{3,})\s*$/.test(line)) { out.push({ k: 'hr' }); i++; continue; }
    if (/^\s*\|.*\|\s*$/.test(line)) {
      const rows: string[][] = [];
      while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) {
        const cells = lines[i].trim().slice(1, -1).split('|').map((c) => c.trim());
        if (!cells.every((c) => /^:?-{2,}:?$/.test(c))) rows.push(cells);
        i++;
      }
      out.push({ k: 'table', rows });
      continue;
    }
    if (/^\s*[-*+]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*[-*+]\s+/, ''));
      out.push({ k: 'ul', items });
      continue;
    }
    if (/^\s*\d+[.)]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*\d+[.)]\s+/, ''));
      out.push({ k: 'ol', items });
      continue;
    }
    if (line.startsWith('>')) {
      const buf: string[] = [];
      while (i < lines.length && lines[i].startsWith('>')) buf.push(lines[i++].replace(/^>\s?/, ''));
      out.push({ k: 'quote', text: buf.join(' ') });
      continue;
    }
    const buf: string[] = [];
    while (i < lines.length && lines[i].trim() && !/^(#{1,6}\s|```|>|\s*[-*+]\s|\s*\d+[.)]\s|\s*\|)/.test(lines[i])) buf.push(lines[i++].trim());
    out.push({ k: 'p', text: buf.join(' ') });
  }
  return out;
}

function Inline({ text, color }: { text: string; color?: string }) {
  const { colors } = useTheme();
  const nodes: ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|__[^_]+__|\*[^*]+\*|_[^_]+_|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let key = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) nodes.push(text.slice(last, m.index));
    const tok = m[0];
    if (tok.startsWith('**') || tok.startsWith('__')) nodes.push(<Text key={key++} style={{ fontWeight: '700' }} color={color}>{tok.slice(2, -2)}</Text>);
    else if (tok.startsWith('`')) nodes.push(<Text key={key++} style={{ fontFamily: fonts.mono, backgroundColor: colors.surfaceAlt }}>{tok.slice(1, -1)}</Text>);
    else if (tok.startsWith('[')) {
      const [, label, url] = /\[([^\]]+)\]\(([^)]+)\)/.exec(tok)!;
      nodes.push(<Text key={key++} color="primary" style={{ textDecorationLine: 'underline' }} accessibilityRole="link" onPress={() => Linking.openURL(url)}>{label}</Text>);
    } else nodes.push(<Text key={key++} style={{ fontStyle: 'italic' }} color={color}>{tok.slice(1, -1)}</Text>);
    last = m.index + tok.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return <>{nodes.map((n, i) => <Fragment key={i}>{n}</Fragment>)}</>;
}

export function Markdown({ source, lang }: { source: string; lang?: string }) {
  const { colors, radius } = useTheme();
  const blocks = parseMarkdown(source);
  return (
    <View style={{ gap: 12 }}>
      {blocks.map((b, i) => {
        switch (b.k) {
          case 'h':
            return <Text key={i} variant={b.level <= 1 ? 'title' : b.level === 2 ? 'heading' : 'subheading'} accessibilityRole="header" lang={lang} style={{ marginTop: i ? 8 : 0 }}><Inline text={b.text} /></Text>;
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
                      <Text key={ci} lang={lang} style={{ flex: 1, padding: 8, fontWeight: ri === 0 ? '700' : '400' }} variant="callout"><Inline text={c} /></Text>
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
