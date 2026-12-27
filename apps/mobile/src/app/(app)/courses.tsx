import type { CefrLevel, CourseDto, EnrollmentDto } from '@gentle/shared';
import { useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { PageIntro } from '@/components/brand';
import { Flag } from '@gentlingo/brand/flags';
import { AllPairsNote, NativeLanguageChooser } from '@/components/shared/NativeLanguagePicker';
import { useCoursePairSwitch } from '@/components/shared/NativeLanguageSwitch';
import { api } from '@/api';
import { errorMessageKey } from '@/api/errors';
import { applyMe, useCourses, useLang } from '@/api/hooks';
import {
  BottomSheet, Button, Card, Chip, CoursePairBadge, Dialog, Icon, Notice, ProgressBar, QueryView, Screen, Section, Text, toast,
} from '@/components/ui';
import { CEFR_LEVELS, LANGUAGES } from '@/config/languages';
import { formatNumber, formatPercent } from '@/i18n/format';
import { useSession } from '@/stores/session';
import { useTheme } from '@/design/theme';

/** Course switcher & language management: several enrollments with independent progress. */
export default function Courses() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const lang = useLang();
  const qc = useQueryClient();
  const me = useSession((s) => s.me);
  const courses = useCourses();
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [addCourse, setAddCourse] = useState<CourseDto | null>(null);
  const [levelFor, setLevelFor] = useState<EnrollmentDto | null>(null);
  const [removeFor, setRemoveFor] = useState<EnrollmentDto | null>(null);
  const [level, setLevel] = useState<CefrLevel>('A1');
  const [showAll, setShowAll] = useState(false);
  const [nativeOpen, setNativeOpen] = useState(false);
  const pair = useCoursePairSwitch();

  const refreshMe = async () => {
    const fresh = await api.me.get();
    applyMe(fresh);
    void qc.invalidateQueries({ queryKey: ['course'] });
    void qc.invalidateQueries({ queryKey: ['courses'] });
  };

  const run = async (key: string, fn: () => Promise<unknown>, done?: string) => {
    setBusy(key);
    setError(null);
    try {
      await fn();
      await refreshMe();
      if (done) toast(done, 'success');
      return true;
    } catch (e) {
      setError(t(errorMessageKey(e)));
      return false;
    } finally {
      setBusy(null);
    }
  };

  const enrollments = me?.enrollments ?? [];
  const enrolledIds = new Set(enrollments.map((e) => e.courseId));

  return (
    <Screen title={t('courses.title')} back>
      <PageIntro art="spot-passport" lead={t('intro.courses')} />
      {error ? <Notice tone="danger" message={error} /> : null}
      {pair.error ? <Notice tone="danger" message={pair.error} /> : null}
      {/* native language = app language + language of explanations; same picker and course-switch offer as Settings */}
      <Card onPress={() => setNativeOpen(true)} accessibilityLabel={`${t('courses.nativeLanguage')}: ${LANGUAGES[lang].nativeName}. ${t('courses.changeNative')}`} testID="courses-native-language">
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Flag code={lang} size={36} accessibilityLabel={null} />
          <View style={{ flex: 1, gap: 2 }}>
            <Text variant="caption" color="textMuted">{t('courses.nativeLanguage')}</Text>
            <Text variant="bodyStrong" lang={LANGUAGES[lang].locale}>{LANGUAGES[lang].nativeName}</Text>
          </View>
          <Text variant="callout" weight="600" color="primary">{t('courses.changeNative')}</Text>
          <Icon name="chevronRight" size={16} color={colors.primary} />
        </View>
      </Card>
      <Section title={t('courses.yourCourses')}>
        <View style={{ gap: 10 }}>
          {enrollments.map((e) => {
            const active = e.id === me?.activeEnrollmentId;
            return (
              <Card key={e.id} selected={active}>
                <View style={{ gap: 10 }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <CoursePairBadge target={e.targetLanguage} instruction={e.instructionLanguage} />
                    {active ? <Chip label={t('courses.active')} tone="primary" size="sm" /> : null}
                  </View>
                  <ProgressBar value={e.progressPercent / 100} label={t('courses.progressA11y')} />
                  <Text variant="caption" color="textMuted">
                    {t('courses.levelLine', { level: e.currentLevel, percent: formatPercent(e.progressPercent / 100, lang), xp: formatNumber(e.xp, lang) })}
                  </Text>
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                    {!active ? (
                      <Button size="sm" label={t('courses.switchTo')} loading={busy === `a${e.id}`} onPress={async () => { if (await run(`a${e.id}`, () => api.courses.activate(e.id), t('courses.switched'))) router.back(); }} />
                    ) : null}
                    <Button size="sm" variant="secondary" label={t('courses.changeLevel')} onPress={() => { setLevel(e.currentLevel); setLevelFor(e); }} />
                    <Button size="sm" variant="ghost" label={t('courses.remove')} onPress={() => setRemoveFor(e)} disabled={enrollments.length <= 1} />
                  </View>
                </View>
              </Card>
            );
          })}
        </View>
      </Section>

      <Section title={t('courses.addCourse')}>
        {/* every language from every language: the five targets for the native language first, all 30 pairs on request */}
        <AllPairsNote from={lang} text={t('courses.allTargets', { language: LANGUAGES[lang].nativeName })} />
        <QueryView query={courses}>
          {(list) => (
            <View style={{ gap: 10 }}>
              {list
                .filter((c) => !enrolledIds.has(c.id) && (showAll || c.instructionLanguage === lang))
                .sort((a, b) => Number(b.instructionLanguage === lang) - Number(a.instructionLanguage === lang))
                .map((c) => (
                <Card key={c.id} onPress={() => { setLevel('A1'); setAddCourse(c); }} accessibilityLabel={c.title}>
                  {/* one tidy row: flags + language name, lesson count on the right (title/description only repeated the name) */}
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                    <View style={{ flex: 1, minWidth: 0 }}>
                      <CoursePairBadge target={c.targetLanguage} instruction={c.instructionLanguage} showInstruction={c.instructionLanguage !== lang} />
                    </View>
                    <Text variant="caption" color="textSubtle">
                      {t('courses.lessonsAvailable', { count: c.levels.reduce((n, l) => n + l.lessonsAvailable, 0) })}
                    </Text>
                    <Icon name="chevronRight" size={16} color={colors.textSubtle} />
                  </View>
                </Card>
              ))}
              <Button
                variant="ghost"
                icon={showAll ? 'chevronUp' : 'chevronDown'}
                label={showAll ? t('courses.showMine', { language: LANGUAGES[lang].nativeName }) : t('courses.showAll')}
                onPress={() => setShowAll((v) => !v)}
              />
            </View>
          )}
        </QueryView>
      </Section>

      <BottomSheet visible={nativeOpen} onDismiss={() => setNativeOpen(false)} title={t('courses.nativeLanguage')}>
        <Text color="textMuted">{t('settings.nativeLanguageNote')}</Text>
        <NativeLanguageChooser
          grid
          label={t('courses.nativeLanguage')}
          onChosen={(l) => {
            setNativeOpen(false);
            // let the sheet close before the course-switch dialog opens (two modals at once misbehave on Android)
            setTimeout(() => pair.onNativeChosen(l), 350);
          }}
        />
      </BottomSheet>
      {pair.dialog}

      <BottomSheet visible={!!addCourse} onDismiss={() => setAddCourse(null)} title={addCourse?.title}>
        <Text color="textMuted">{t('courses.pickStartLevel')}</Text>
        <LevelChips value={level} onChange={setLevel} />
        <Button
          label={t('courses.enroll')}
          loading={busy === 'enroll'}
          onPress={async () => {
            if (!addCourse) return;
            const ok = await run('enroll', async () => {
              const en = await api.courses.enroll(addCourse.id, level);
              await api.courses.activate(en.id);
            }, t('courses.enrolled'));
            if (ok) setAddCourse(null);
          }}
        />
        <Button
          variant="secondary"
          icon="target"
          label={t('courses.placementInstead')}
          onPress={async () => {
            if (!addCourse) return;
            const id = addCourse.id;
            const ok = await run('enroll', async () => {
              const en = await api.courses.enroll(id, 'A1');
              await api.courses.activate(en.id);
            });
            if (ok) {
              setAddCourse(null);
              router.push({ pathname: '/assessment/[kind]', params: { kind: 'placement', courseId: id } });
            }
          }}
        />
      </BottomSheet>

      <BottomSheet visible={!!levelFor} onDismiss={() => setLevelFor(null)} title={t('courses.changeLevel')}>
        <Text color="textMuted">{t('courses.changeLevelBody')}</Text>
        <LevelChips value={level} onChange={setLevel} />
        <Button label={t('common.save')} loading={busy === 'level'} onPress={async () => { if (levelFor && (await run('level', () => api.courses.setLevel(levelFor.id, level), t('common.saved')))) setLevelFor(null); }} />
      </BottomSheet>

      <Dialog
        visible={!!removeFor}
        title={t('courses.removeTitle')}
        message={t('courses.removeBody')}
        onDismiss={() => setRemoveFor(null)}
        actions={[
          { label: t('courses.removeKeep'), variant: 'danger', loading: busy === 'remove', onPress: async () => { if (removeFor && (await run('remove', () => api.courses.unenroll(removeFor.id, false), t('courses.removed')))) setRemoveFor(null); } },
          { label: t('common.cancel'), variant: 'ghost', onPress: () => setRemoveFor(null) },
        ]}
      />
    </Screen>
  );
}

function LevelChips({ value, onChange }: { value: CefrLevel; onChange: (l: CefrLevel) => void }) {
  const { t } = useTranslation();
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={t('courses.level')} style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      {CEFR_LEVELS.map((l) => (
        <Chip key={l} role="radio" label={`${l} · ${t(`levels.${l}.name`)}`} selected={value === l} onPress={() => onChange(l)} />
      ))}
    </View>
  );
}
