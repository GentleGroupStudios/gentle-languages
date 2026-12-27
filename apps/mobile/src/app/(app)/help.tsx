import type { FeedbackRequest } from '@gentle/shared';
import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { Linking, Platform, Pressable, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { PageIntro } from '@/components/brand';
import { api } from '@/api';
import { errorMessageKey } from '@/api/errors';
import { Button, Card, Chip, Icon, Notice, Screen, Section, Text, TextField, toast } from '@/components/ui';
import { focusRing, type InteractionState } from '@/components/ui/focus';
import { env } from '@/config/env';
import { useTheme } from '@/design/theme';
import { useIsOnline } from '@/features/offline';
import { useSession } from '@/stores/session';

const FAQ_COUNT = 7;
const FEEDBACK_TYPES: FeedbackRequest['type'][] = ['bug', 'content', 'idea', 'other'];

/** FAQ, in-app feedback and support requests. */
export default function Help() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const online = useIsOnline();
  const user = useSession((s) => s.me?.user);
  const [open, setOpen] = useState<number | null>(null);
  const [type, setType] = useState<FeedbackRequest['type']>('idea');
  const [feedback, setFeedback] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');

  const sendFeedback = useMutation({
    mutationFn: () => api.feedback({ type, message: feedback.trim(), context: { platform: Platform.OS } }),
    onSuccess: () => { setFeedback(''); toast(t('help.feedbackThanks'), 'success'); },
    onError: (e) => toast(t(errorMessageKey(e)), 'danger'),
  });
  const sendSupport = useMutation({
    mutationFn: () => api.support({ subject: subject.trim(), message: message.trim(), email: user?.email ?? (email.trim() || null) }),
    onSuccess: () => { setSubject(''); setMessage(''); toast(t('help.supportSent'), 'success'); },
    onError: (e) => toast(t(errorMessageKey(e)), 'danger'),
  });

  return (
    <Screen back title={t('help.title')} keyboard>
      <PageIntro art="tomo-read-letter" artWidth={92} lead={t('intro.help')} />
      <Section title={t('help.faq')}>
        <Card padded={false}>
          {Array.from({ length: FAQ_COUNT }, (_, i) => i + 1).map((n) => (
            <View key={n} style={{ borderTopWidth: n > 1 ? 1 : 0, borderTopColor: colors.border }}>
              <Pressable
                onPress={() => setOpen(open === n ? null : n)}
                accessibilityRole="button"
                accessibilityState={{ expanded: open === n }}
                style={(s) => [{ flexDirection: 'row', alignItems: 'center', gap: 8, padding: 14, minHeight: 48 }, focusRing(s as InteractionState, colors)]}>
                <Text variant="bodyStrong" style={{ flex: 1 }}>{t(`help.q${n}`)}</Text>
                <Icon name={open === n ? 'chevronUp' : 'chevronDown'} color={colors.textSubtle} />
              </Pressable>
              {open === n ? <Text color="textMuted" style={{ paddingHorizontal: 14, paddingBottom: 14 }}>{t(`help.a${n}`)}</Text> : null}
            </View>
          ))}
        </Card>
      </Section>

      {!online ? <Notice tone="warning" message={t('common.offlineAction')} /> : null}

      <Section title={t('help.feedback')}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }} accessibilityRole="radiogroup">
          {FEEDBACK_TYPES.map((x) => <Chip key={x} role="radio" selected={type === x} label={t(`help.feedbackType.${x}`)} onPress={() => setType(x)} />)}
        </View>
        <TextField label={t('help.feedbackLabel')} multiline multilineHeight={110} value={feedback} onChangeText={setFeedback} maxLength={4000} />
        <Button label={t('help.sendFeedback')} onPress={() => sendFeedback.mutate()} loading={sendFeedback.isPending} disabled={!online || feedback.trim().length < 5} />
      </Section>

      <Section title={t('help.support')}>
        <TextField label={t('help.subject')} value={subject} onChangeText={setSubject} maxLength={200} />
        <TextField label={t('help.message')} multiline multilineHeight={130} value={message} onChangeText={setMessage} maxLength={4000} />
        {!user?.email ? <TextField label={t('help.replyEmail')} hint={t('help.replyEmailHint')} keyboardType="email-address" autoCapitalize="none" autoComplete="email" value={email} onChangeText={setEmail} /> : null}
        <Button variant="secondary" label={t('help.sendSupport')} onPress={() => sendSupport.mutate()} loading={sendSupport.isPending} disabled={!online || subject.trim().length < 3 || message.trim().length < 10} />
        {env.supportEmail ? <Button variant="ghost" icon="mail" label={t('help.emailUs', { email: env.supportEmail })} onPress={() => void Linking.openURL(`mailto:${env.supportEmail}`)} /> : null}
      </Section>
    </Screen>
  );
}
