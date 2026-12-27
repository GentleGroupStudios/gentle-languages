import type { CefrLevel, LanguageCode, LearningGoal, OnboardingRequest } from '@gentle/shared';
import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { api } from '@/api';
import { errorMessageKey } from '@/api/errors';
import { applyMe, useCourses, useUpdateSettings } from '@/api/hooks';
import { LanguagePicker } from '@/components/shared/LanguagePicker';
import { TimeChooser } from '@/components/shared/TimeChooser';
import { Illustration, LevelStamp, StepTrail, type IllustrationName } from '@/components/brand';
import { Button, Card, Icon, type IconName, Notice, Screen, SwitchRow, Text } from '@/components/ui';
import { deviceTimeZone } from '@/config/defaults';
import { CEFR_LEVELS, DAILY_GOALS, LANGUAGES, LEARNING_GOALS } from '@/config/languages';
import { useTheme } from '@/design/theme';
import { notificationsSupported, requestPermission } from '@/features/notifications';
import { usePreferences } from '@/stores/preferences';

type Step = 'interface' | 'instruction' | 'target' | 'goal' | 'level' | 'daily' | 'notifications';
const STEPS: Step[] = ['interface', 'instruction', 'target', 'goal', 'level', 'daily', 'notifications'];
/** Tomo accompanies every step */
const ART: Record<Step, IllustrationName> = {
  interface: 'onboarding-welcome', instruction: 'tomo-read-letter', target: 'onboarding-language', goal: 'onboarding-goal',
  level: 'tomo-think', daily: 'tomo-streak-lantern', notifications: 'onboarding-ready',
};
const GOAL_ICON: Record<(typeof LEARNING_GOALS)[number], IconName> = {
  travel: 'postcard', work: 'mailbag', education: 'grammar', living_abroad: 'globe', conversation: 'chat', family: 'heart', exam: 'target', personal: 'leaf',
};

export default function Onboarding() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const ui = usePreferences((s) => s.settings.interfaceLanguage);
  const updateSettings = useUpdateSettings();
  const courses = useCourses();
  const [step, setStep] = useState(0);
  const [instruction, setInstruction] = useState<LanguageCode>(ui);
  const [target, setTarget] = useState<LanguageCode | null>(null);
  const [goal, setGoal] = useState<LearningGoal | null>(null);
  const [level, setLevel] = useState<CefrLevel | 'placement' | null>(null);
  const [daily, setDaily] = useState<OnboardingRequest['dailyGoalMinutes']>(10);
  const [notify, setNotify] = useState(false);
  const [reminder, setReminder] = useState('19:00');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const current = STEPS[step];

  const courseExists = (tgt: LanguageCode) => !courses.data || courses.data.some((c) => c.targetLanguage === tgt && c.instructionLanguage === instruction);
  const canNext = {
    interface: true,
    instruction: true,
    target: !!target && target !== instruction && courseExists(target),
    goal: !!goal,
    level: !!level,
    daily: true,
    notifications: true,
  }[current];

  const finish = async () => {
    if (!target || !goal || !level) return;
    setBusy(true);
    setError(null);
    try {
      const me = await api.me.onboarding({
        interfaceLanguage: ui, instructionLanguage: instruction, targetLanguage: target, learningGoal: goal,
        startLevel: level === 'placement' ? 'A1' : level, dailyGoalMinutes: daily, notificationsEnabled: notify,
        reminderTime: notify ? reminder : null, timeZone: deviceTimeZone(), preferredActivities: [],
      });
      const courseId = me.enrollments.find((e) => e.id === me.activeEnrollmentId)?.courseId ?? `${target}-${instruction}`;
      applyMe(me);
      if (level === 'placement') setTimeout(() => router.replace({ pathname: '/assessment/[kind]', params: { kind: 'placement', courseId } }), 0);
      else setTimeout(() => router.replace('/'), 0);
    } catch (e) {
      setError(t(errorMessageKey(e)));
    } finally {
      setBusy(false);
    }
  };

  const next = () => (step < STEPS.length - 1 ? setStep(step + 1) : finish());
  const titles: Record<Step, string> = {
    interface: t('onboarding.interfaceTitle'),
    instruction: t('onboarding.instructionTitle'),
    target: t('onboarding.targetTitle'),
    goal: t('onboarding.goalTitle'),
    level: t('onboarding.levelTitle'),
    daily: t('onboarding.dailyTitle'),
    notifications: t('onboarding.notificationsTitle'),
  };

  return (
    <Screen
      header={step > 0}
      back={step > 0 ? () => setStep(step - 1) : undefined}
      footer={<Button label={step === STEPS.length - 1 ? t('onboarding.finish') : t('common.continue')} size="lg" disabled={!canNext} loading={busy} onPress={next} testID="onboarding-next" />}>
      <StepTrail current={step} total={STEPS.length} label={t('onboarding.progress', { current: step + 1, total: STEPS.length })} />
      <View style={{ alignItems: 'center', marginTop: 4 }}>
        <Illustration name={ART[current]} width={ART[current].startsWith('onboarding-') ? 260 : 150} />
      </View>
      <Text variant="title" accessibilityRole="header">{titles[current]}</Text>
      {error ? <Notice tone="danger" message={error} /> : null}

      {current === 'interface' ? (
        <>
          <Text color="textMuted">{t('onboarding.interfaceBody')}</Text>
          <LanguagePicker label={titles.interface} value={ui} onChange={(l) => { updateSettings.mutate({ interfaceLanguage: l }); setInstruction(l); }} />
        </>
      ) : null}

      {current === 'instruction' ? (
        <>
          <Text color="textMuted">{t('onboarding.instructionBody')}</Text>
          <LanguagePicker label={titles.instruction} value={instruction} onChange={(l) => { setInstruction(l); if (target === l) setTarget(null); }} />
        </>
      ) : null}

      {current === 'target' ? (
        <>
          <Text color="textMuted">{t('onboarding.targetBody', { language: LANGUAGES[instruction].nativeName })}</Text>
          {courses.error ? <Notice tone="warning" message={t(errorMessageKey(courses.error))} /> : null}
          <LanguagePicker label={titles.target} value={target} onChange={setTarget} exclude={[instruction]} />
          {target && !courseExists(target) ? <Notice tone="info" message={t('onboarding.courseUnavailable')} /> : null}
        </>
      ) : null}

      {current === 'goal' ? (
        <View accessibilityRole="radiogroup" accessibilityLabel={titles.goal} style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
          {LEARNING_GOALS.map((g) => (
            <Card key={g} onPress={() => setGoal(g)} selected={goal === g} accessibilityLabel={t(`goals.${g}`)} style={{ flexGrow: 1, flexBasis: 150 }} padded={false}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, padding: 14 }} accessibilityState={{ checked: goal === g }}>
                <Icon name={GOAL_ICON[g]} size={24} color={goal === g ? colors.primary : colors.textMuted} accent={goal === g ? colors.highlight : null} />
                <Text variant="bodyStrong" style={{ flex: 1 }}>{t(`goals.${g}`)}</Text>
              </View>
            </Card>
          ))}
        </View>
      ) : null}

      {current === 'level' ? (
        <View style={{ gap: 10 }} accessibilityRole="radiogroup" accessibilityLabel={titles.level}>
          <Card onPress={() => setLevel('placement')} selected={level === 'placement'} accessibilityLabel={t('onboarding.placement')}>
            <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
              <Illustration name="spot-map" width={48} />
              <View style={{ flex: 1 }}>
                <Text variant="bodyStrong">{t('onboarding.placement')}</Text>
                <Text variant="caption" color="textMuted">{t('onboarding.placementBody')}</Text>
              </View>
            </View>
          </Card>
          {CEFR_LEVELS.map((l) => (
            <Card key={l} onPress={() => setLevel(l)} selected={level === l} accessibilityLabel={`${l}, ${t(`levels.${l}.name`)}`}>
              <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
                <LevelStamp level={l} size={48} />
                <View style={{ flex: 1 }}>
                  <Text variant="bodyStrong">{t(`levels.${l}.name`)}</Text>
                  <Text variant="caption" color="textMuted">{t(`levels.${l}.description`)}</Text>
                </View>
              </View>
            </Card>
          ))}
        </View>
      ) : null}

      {current === 'daily' ? (
        <>
          <Text color="textMuted">{t('onboarding.dailyBody')}</Text>
          <View accessibilityRole="radiogroup" accessibilityLabel={titles.daily} style={{ gap: 10 }}>
            {DAILY_GOALS.map((m) => (
              <Card key={m} onPress={() => setDaily(m)} selected={daily === m} accessibilityLabel={t('onboarding.minutesPerDay', { count: m })}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text variant="bodyStrong">{t('onboarding.minutesPerDay', { count: m })}</Text>
                  <Text variant="caption" color="textMuted">{t(`onboarding.dailyLabel.${m}`)}</Text>
                </View>
              </Card>
            ))}
          </View>
        </>
      ) : null}

      {current === 'notifications' ? (
        <>
          <Text color="textMuted">{t('onboarding.notificationsBody')}</Text>
          {notificationsSupported ? (
            <Card padded={false}>
              <SwitchRow
                title={t('onboarding.remindMe')}
                value={notify}
                onValueChange={async (v) => {
                  if (v) {
                    const granted = await requestPermission();
                    setNotify(granted);
                    if (!granted) setError(t('notifications.permissionDenied'));
                  } else setNotify(false);
                }}
                icon="bell"
              />
              {notify ? (
                <View style={{ padding: 14, gap: 8 }}>
                  <Text variant="caption" color="textMuted">{t('settings.reminderTime')}</Text>
                  <TimeChooser value={reminder} onChange={setReminder} label={t('settings.reminderTime')} />
                </View>
              ) : null}
            </Card>
          ) : (
            <Notice tone="info" message={t('notifications.webUnsupported')} />
          )}
          <Text variant="caption" color="textSubtle">{t('onboarding.changeLater')}</Text>
        </>
      ) : null}
    </Screen>
  );
}
