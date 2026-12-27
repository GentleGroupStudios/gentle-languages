import { render, screen } from '@testing-library/react-native';

import '@/i18n/setup';
import { MicButton } from '@/components/shared/MicButton';
import { meteringToLevel } from '@/features/audio/recorder';

describe('live mic level', () => {
  it('maps metering dBFS to 0…1: silence stays 0, speech rises, loud clips to 1', () => {
    expect(meteringToLevel(undefined)).toBe(0);
    expect(meteringToLevel(-160)).toBe(0);
    expect(meteringToLevel(-55)).toBe(0);
    const quiet = meteringToLevel(-45);
    const loud = meteringToLevel(-20);
    expect(quiet).toBeGreaterThan(0);
    expect(loud).toBeGreaterThan(quiet);
    expect(meteringToLevel(-3)).toBe(1);
    expect(meteringToLevel(Number.NaN)).toBe(0);
  });

  it('renders an accessible record / stop button', async () => {
    const onPress = jest.fn();
    const { rerender } = await render(<MicButton recording={false} level={0} onPress={onPress} label="Start recording" />);
    expect(screen.getByRole('button', { name: 'Start recording' })).toBeTruthy();
    await rerender(<MicButton recording level={0.6} onPress={onPress} label="Stop recording" />);
    expect(screen.getByRole('button', { name: 'Stop recording' }).props.accessibilityState).toMatchObject({ selected: true });
  });
});
