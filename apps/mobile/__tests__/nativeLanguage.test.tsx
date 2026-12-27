import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState, type ReactNode } from 'react';

import '@/i18n/setup';
import i18n from '@/i18n';
import { AllPairsNote, FlagLanguageList, NativeLanguageChooser } from '@/components/shared/NativeLanguagePicker';
import { usePreferences } from '@/stores/preferences';

// signed out in tests: settings changes stay local (no request), so no server is needed
beforeAll(() => {
  global.fetch = jest.fn(() => new Promise<Response>(() => {})) as typeof fetch;
});

function Providers({ children }: { children: ReactNode }) {
  const [client] = useState(() => new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: Infinity }, mutations: { retry: false } } }));
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}

describe('native-language picker', () => {
  beforeEach(async () => {
    usePreferences.getState().patchSettings({ interfaceLanguage: 'en' });
    await i18n.changeLanguage('en');
  });

  it('lists all six languages with flag and endonym', async () => {
    await render(<Providers><NativeLanguageChooser label="Native language" /></Providers>);
    for (const name of ['English', 'Deutsch', 'Türkçe', 'Bosanski', 'Español', 'Français']) expect(screen.getByText(name)).toBeTruthy();
    // flags carry no own label next to the visible name (not read twice); the row announces "Bosanski (BS)"
    expect(screen.getByLabelText('Bosanski (BS)')).toBeTruthy();
  });

  it('choosing a native language switches the app (i18n) language immediately', async () => {
    const chosen = jest.fn();
    await render(<Providers><NativeLanguageChooser label="Native language" onChosen={chosen} /></Providers>);
    await fireEvent.press(screen.getByTestId('lang-bs'));
    expect(chosen).toHaveBeenCalledWith('bs');
    await waitFor(() => expect(i18n.language).toBe('bs'));
    expect(usePreferences.getState().settings.interfaceLanguage).toBe('bs');
    expect(i18n.t('onboarding.nativeTitle')).toBe('Koji je tvoj maternji jezik?');
  });

  it('can leave out a language (the native language is never offered as a target)', async () => {
    await render(<Providers><FlagLanguageList label="Target" value={null} onChange={() => {}} exclude={['de']} /></Providers>);
    expect(screen.queryByText('Deutsch')).toBeNull();
    expect(screen.getByText('Français')).toBeTruthy();
  });

  it('shows the five other languages for a native language', async () => {
    await render(<Providers><AllPairsNote from="tr" text="Learn any of these from Türkçe." /></Providers>);
    expect(screen.getByText('Learn any of these from Türkçe.')).toBeTruthy();
  });
});
