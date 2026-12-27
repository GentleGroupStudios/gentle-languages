import { Redirect } from 'expo-router';

/** Gentlingo is completely free (no plans, no in-app purchases). Old links to the former subscription screen go home. */
export default function SubscriptionRedirect() {
  return <Redirect href="/" />;
}
