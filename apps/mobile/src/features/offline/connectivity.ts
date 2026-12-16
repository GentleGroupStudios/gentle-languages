import NetInfo, { useNetInfo } from '@react-native-community/netinfo';

/** true unless NetInfo positively reports no connection (unknown counts as online). */
export function useIsOnline(): boolean {
  const s = useNetInfo();
  return s.isConnected !== false && s.isInternetReachable !== false;
}

export async function isOnlineNow(): Promise<boolean> {
  try {
    const s = await NetInfo.fetch();
    return s.isConnected !== false && s.isInternetReachable !== false;
  } catch {
    return true;
  }
}
