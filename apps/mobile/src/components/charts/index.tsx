import { useState } from 'react';
import { View, type LayoutChangeEvent } from 'react-native';
import Svg, { G, Line, Rect, Text as SvgText } from 'react-native-svg';

import { Text } from '@/components/ui';
import { useTheme } from '@/design/theme';

function useWidth(initial = 320) {
  const [width, setWidth] = useState(initial);
  return { width, onLayout: (e: LayoutChangeEvent) => setWidth(Math.max(120, Math.round(e.nativeEvent.layout.width))) };
}

export interface BarDatum { key: string; label: string; value: number; a11y: string }

/** Vertical bar chart. Screen readers get one summary label (bars are decorative). */
export function BarChart({ data, height = 160, summary, color, goal }: { data: BarDatum[]; height?: number; summary: string; color?: string; goal?: number }) {
  const { colors } = useTheme();
  const { width, onLayout } = useWidth();
  const max = Math.max(1, goal ?? 0, ...data.map((d) => d.value));
  const padBottom = 20;
  const chartH = height - padBottom;
  const slot = width / Math.max(1, data.length);
  const barW = Math.max(3, Math.min(28, slot * 0.6));
  const labelEvery = Math.ceil(data.length / 8);
  return (
    <View onLayout={onLayout} accessible accessibilityRole="image" accessibilityLabel={summary}>
      <Svg width={width} height={height}>
        <Line x1={0} x2={width} y1={chartH} y2={chartH} stroke={colors.border} strokeWidth={1} />
        {goal ? <Line x1={0} x2={width} y1={chartH - (goal / max) * (chartH - 8)} y2={chartH - (goal / max) * (chartH - 8)} stroke={colors.accent} strokeDasharray="4 4" strokeWidth={1} /> : null}
        {data.map((d, i) => {
          const h = (d.value / max) * (chartH - 8);
          const x = i * slot + (slot - barW) / 2;
          return (
            <G key={d.key}>
              <Rect x={x} y={chartH - h} width={barW} height={Math.max(h, d.value > 0 ? 2 : 0)} rx={Math.min(4, barW / 2)} fill={color ?? colors.primary} />
              {i % labelEvery === 0 ? (
                <SvgText x={i * slot + slot / 2} y={height - 4} fontSize={10} fill={colors.textSubtle} textAnchor="middle">{d.label}</SvgText>
              ) : null}
            </G>
          );
        })}
      </Svg>
    </View>
  );
}

/** Horizontal mastery bars (0..1) with labels. */
export function MasteryBars({ items }: { items: { key: string; label: string; value: number; valueLabel: string }[] }) {
  const { colors, radius } = useTheme();
  return (
    <View style={{ gap: 10 }}>
      {items.map((it, i) => (
        <View key={it.key} accessible accessibilityLabel={`${it.label}: ${it.valueLabel}`} style={{ gap: 4 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text variant="callout">{it.label}</Text>
            <Text variant="callout" color="textMuted">{it.valueLabel}</Text>
          </View>
          <View style={{ height: 10, borderRadius: radius.pill, backgroundColor: colors.surfaceSunken, overflow: 'hidden' }}>
            <View style={{ width: `${Math.round(Math.max(0, Math.min(1, it.value)) * 100)}%`, height: '100%', backgroundColor: colors.chart[i % colors.chart.length], borderRadius: radius.pill }} />
          </View>
        </View>
      ))}
    </View>
  );
}

/** GitHub-style activity calendar: columns are weeks (Mon–Sun), intensity by minutes. */
export function StreakCalendar({ days, weeks = 12, summary, today = new Date() }: { days: { date: string; minutes: number }[]; weeks?: number; summary: string; today?: Date }) {
  const { colors } = useTheme();
  const { width, onLayout } = useWidth();
  const byDate = new Map(days.map((d) => [d.date.slice(0, 10), d.minutes]));
  const gap = 3;
  const cell = Math.max(8, Math.min(18, (width - gap * (weeks - 1)) / weeks));
  const end = new Date(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()));
  const dow = (end.getUTCDay() + 6) % 7; // 0 = Monday
  const start = new Date(end);
  start.setUTCDate(end.getUTCDate() - dow - (weeks - 1) * 7);
  const max = Math.max(1, ...days.map((d) => d.minutes));
  const cells: { x: number; y: number; fill: string; key: string }[] = [];
  for (let w = 0; w < weeks; w++) {
    for (let d = 0; d < 7; d++) {
      const date = new Date(start);
      date.setUTCDate(start.getUTCDate() + w * 7 + d);
      if (date > end) continue;
      const key = date.toISOString().slice(0, 10);
      const m = byDate.get(key) ?? 0;
      const level = m <= 0 ? 0 : Math.min(4, Math.ceil((m / max) * 4));
      const fill = level === 0 ? colors.surfaceSunken : [colors.primarySoft, colors.chart[5], colors.primary, colors.primaryPressed][level - 1];
      cells.push({ x: w * (cell + gap), y: d * (cell + gap), fill, key });
    }
  }
  return (
    <View onLayout={onLayout} accessible accessibilityRole="image" accessibilityLabel={summary}>
      <Svg width={weeks * (cell + gap)} height={7 * (cell + gap)}>
        {cells.map((c) => <Rect key={c.key} x={c.x} y={c.y} width={cell} height={cell} rx={3} fill={c.fill} />)}
      </Svg>
    </View>
  );
}
