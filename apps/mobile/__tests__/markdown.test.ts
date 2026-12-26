import { inlinePlainText, parseInline, parseMarkdown } from '@/components/shared/markdownParse';
import { formatIpa } from '@/lib/text';

const plain = (s: string) => inlinePlainText(parseInline(s));

describe('parseInline', () => {
  it('handles flat bold, italic, code and links', () => {
    expect(parseInline('a **b** *c* `d` [e](https://x.test)')).toEqual([
      'a ', { t: 'b', children: ['b'] }, ' ', { t: 'i', children: ['c'] }, ' ', { t: 'code', text: 'd' }, ' ', { t: 'link', label: 'e', url: 'https://x.test' },
    ]);
  });

  it('nests a bold question word inside an italic sentence (German W-questions)', () => {
    expect(parseInline('***Wo** wohnst du?* — Where do you live?')).toEqual([
      { t: 'i', children: [{ t: 'b', children: ['Wo'] }, ' wohnst du?'] }, ' — Where do you live?',
    ]);
  });

  it.each([
    ['***Deshalb** / **Deswegen** / **Darum*** (that is why)', 'Deshalb / Deswegen / Darum (that is why)'],
    ['***halb neun* = 8:30**, isto', 'halb neun = 8:30, isto'],
    ['*mein**en** Bruder, dein**en** Kaffee*.', 'meinen Bruder, deinen Kaffee.'],
    ['die rot**e** Jacke', 'die rote Jacke'],
    ["*I**'ve lived** in Berlin **for** five years.*", "I've lived in Berlin for five years."],
    ['Il **n’**habite **pas** ici.', 'Il n’habite pas ici.'],
    ["doğru soru *Do you work?*'tür.", "doğru soru Do you work?'tür."],
    ['*Could you tell me where it is**?*** – aber *I know where it is**.***', 'Could you tell me where it is? – aber I know where it is.'],
    ['***Sanki** yıllardır tanışıyor**muşuz gibi** konuştuk.*', 'Sanki yıllardır tanışıyormuşuz gibi konuştuk.'],
    ['***ver**brauchen, **ver**schwenden*', 'verbrauchen, verschwenden'],
    ['Nicht ~~for to save~~: *to learn*', 'Nicht for to save: to learn'],
  ])('renders %j without visible markers', (src, expected) => {
    expect(plain(src)).toBe(expected);
  });

  it('keeps literal asterisks that are not emphasis', () => {
    expect(plain('ins Fettnäpfchen treten, not *in den Fetttopf treten.')).toBe('ins Fettnäpfchen treten, not *in den Fetttopf treten.');
    expect(plain('Lehrer*innen und Schüler*innen')).toBe('Lehrer*innen und Schüler*innen');
    expect(plain('5 * 3 = 15')).toBe('5 * 3 = 15');
    expect(plain('Er ___ nach Hause, sie ___ hier.')).toBe('Er ___ nach Hause, sie ___ hier.');
    expect(plain('a \\*not italic\\*')).toBe('a *not italic*');
  });

  it('marks strikethrough', () => {
    expect(parseInline('~~wrong~~ right')).toEqual([{ t: 's', children: ['wrong'] }, ' right']);
  });
});

describe('parseMarkdown', () => {
  it('splits lists, tables and paragraphs', () => {
    const blocks = parseMarkdown('Intro **x**.\n\n- ***Wo** wohnst du?*\n- b\n\n| A | B |\n|---|---|\n| *a* | b |');
    expect(blocks.map((b) => b.k)).toEqual(['p', 'ul', 'table']);
    expect(blocks[1]).toEqual({ k: 'ul', items: ['***Wo** wohnst du?*', 'b'] });
    expect(blocks[2]).toEqual({ k: 'table', rows: [['A', 'B'], ['*a*', 'b']] });
  });
});

describe('formatIpa (flashcards and word detail show one pair of slashes)', () => {
  it.each([
    ['/pliːz/', '/pliːz/'],
    ['pliːz', '/pliːz/'],
    ['//pliːz//', '/pliːz/'],
    [' /pliːz/ ', '/pliːz/'],
    ['[ˈʃtʁaːsə]', '[ˈʃtʁaːsə]'],
    ['', null],
    ['//', null],
    [null, null],
  ])('%j → %j', (input, expected) => expect(formatIpa(input)).toBe(expected));
});
