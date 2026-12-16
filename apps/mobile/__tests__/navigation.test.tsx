import { fireEvent, screen, waitFor } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

import { queryClient } from '@/api/queryClient';

/**
 * Smoke test over the real route tree (src/app): a signed-out cold start lands on the welcome screen,
 * protected routes redirect there, and the auth flow is navigable.
 */
// Rendering the real route tree is slow on a cold transform cache; the 5 s default is too tight for CI.
jest.setTimeout(30000);

describe('navigation', () => {
  beforeEach(() => {
    // no server in tests: the refresh call fails fast and the app boots signed out
    global.fetch = jest.fn(async () => new Response(JSON.stringify({ status: 401, code: 'unauthorized' }), { status: 401 })) as unknown as typeof fetch;
  });

  afterEach(() => {
    queryClient.clear(); // drop cache GC timers so Jest can exit
  });

  it('boots signed out into the welcome screen and navigates to sign-in', async () => {
    await renderRouter('./src/app', { initialUrl: '/' });
    await waitFor(() => expect(screen.getByText('Get started')).toBeTruthy(), { timeout: 5000 });
    expect(screen).toHavePathname('/welcome');

    await fireEvent.press(screen.getByText('I already have an account'));
    await waitFor(() => expect(screen.getByText('Welcome back')).toBeTruthy());
    expect(screen).toHavePathname('/sign-in');
  });

  it('redirects protected deep links to the auth flow when signed out', async () => {
    await renderRouter('./src/app', { initialUrl: '/statistics' });
    await waitFor(() => expect(screen.getByText('Get started')).toBeTruthy(), { timeout: 5000 });
  });

  it('keeps public legal pages reachable without an account', async () => {
    await renderRouter('./src/app', { initialUrl: '/legal/terms' });
    await waitFor(() => expect(screen.getByText('Terms of Use')).toBeTruthy(), { timeout: 5000 });
    expect(screen).toHavePathname('/legal/terms');
  });
});
