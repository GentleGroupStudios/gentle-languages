import type { AiConversationDto, AiMessageDto } from '@gentle/shared';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { router, useLocalSearchParams } from 'expo-router';
import { useRef, useState } from 'react';
import { FlatList, Platform, TextInput, View, type TextInputInstance } from 'react-native';
import { useTranslation } from 'react-i18next';

import { api } from '@/api';
import { ApiError, errorMessageKey } from '@/api/errors';
import { useAiStatus } from '@/api/hooks';
import { Illustration, usePaperEdge } from '@/components/brand';
import { Button, Chip, Dialog, EmptyState, Icon, IconButton, Notice, QueryView, Screen, Text, toast } from '@/components/ui';
import { LANGUAGES } from '@/config/languages';
import { useTheme } from '@/design/theme';
import { AudioButton } from '@/features/exercises/parts/AudioButton';
import { insertAt, SpecialCharBar } from '@/features/exercises/parts/SpecialCharBar';
import { useIsOnline } from '@/features/offline';
import { uuid } from '@/lib/uuid';
import { useSession } from '@/stores/session';

/** Chat / roleplay session with the AI tutor. */
export default function TutorChat() {
  const { t } = useTranslation();
  const { colors, radius, type, tones } = useTheme();
  const paperEdge = usePaperEdge();
  const qc = useQueryClient();
  const online = useIsOnline();
  const { id } = useLocalSearchParams<{ id: string }>();
  const key = ['ai', 'conversation', id] as const;
  const q = useQuery({ queryKey: key, enabled: !!id, queryFn: ({ signal }) => api.ai.get(id!, signal) });
  const status = useAiStatus();
  const me = useSession((s) => s.me);
  const [draft, setDraft] = useState('');
  const [pending, setPending] = useState<string | null>(null);
  const [showTranslations, setShowTranslations] = useState<Record<string, boolean>>({});
  const [confirmFinish, setConfirmFinish] = useState(false);
  const sel = useRef<{ start: number; end: number } | null>(null);
  const input = useRef<TextInputInstance>(null);
  const list = useRef<FlatList<AiMessageDto>>(null);
  const idem = useRef(uuid());

  const target = q.data ? me?.enrollments.find((e) => e.courseId === q.data!.courseId)?.targetLanguage ?? null : null;
  const locale = target ? LANGUAGES[target].locale : undefined;

  const send = useMutation({
    mutationFn: (content: string) => api.ai.send(id!, { content, idempotencyKey: idem.current }),
    onMutate: (content) => setPending(content),
    onSuccess: (res) => {
      idem.current = uuid();
      setDraft('');
      qc.setQueryData<AiConversationDto>(key, (c) => (c ? { ...c, messages: [...c.messages, res.userMessage, res.assistantMessage], messageCount: c.messageCount + 2 } : c));
      qc.setQueryData(['ai', 'status'], (s: unknown) => (s && typeof s === 'object' ? { ...s, usedToday: res.usage.usedToday, dailyLimit: res.usage.dailyLimit } : s));
      void qc.invalidateQueries({ queryKey: ['ai', 'conversations'] });
    },
    onError: (e) => toast(e instanceof ApiError && e.status === 429 ? t('tutor.limitReached') : t(errorMessageKey(e)), 'danger'),
    onSettled: () => setPending(null),
  });

  const finish = useMutation({
    mutationFn: () => api.ai.finish(id!),
    onSuccess: (result) => {
      qc.setQueryData(['ai', 'result', id], result);
      void qc.invalidateQueries({ queryKey: ['ai'] });
      router.replace({ pathname: '/tutor/results/[id]', params: { id: id! } });
    },
    onError: (e) => toast(t(errorMessageKey(e)), 'danger'),
  });

  const submit = () => {
    const text = draft.trim();
    if (!text || send.isPending || !online) return;
    send.mutate(text);
  };

  const limitReached = !!status.data && status.data.usedToday >= status.data.dailyLimit;
  const finished = !!q.data?.finished;

  const renderMessage = ({ item }: { item: AiMessageDto }) => {
    const mine = item.role === 'user';
    return (
      <View style={{ alignItems: mine ? 'flex-end' : 'flex-start', marginBottom: 14, gap: 6 }}>
        {/* letters back and forth: Tomo's replies are postcards with his portrait, yours are teal notes on a printed edge */}
        <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 8, maxWidth: '92%' }}>
          {!mine ? <Illustration name="tomo-head" width={34} style={{ marginBottom: 4 }} /> : null}
          <View
            accessible
            accessibilityLabel={`${mine ? t('tutor.you') : t('tutor.tutor')}: ${item.content}`}
            style={{ flexShrink: 1, paddingHorizontal: 14, paddingVertical: 12, borderRadius: radius.lg, borderBottomRightRadius: mine ? 6 : radius.lg, borderBottomLeftRadius: mine ? radius.lg : 6, backgroundColor: mine ? colors.primary : colors.surface, borderWidth: 1, borderColor: mine ? colors.primary : colors.border, borderBottomWidth: 3, borderBottomColor: mine ? tones.buttonEdge.primary : paperEdge }}>
            <Text color={mine ? colors.onPrimary : 'text'} lang={locale}>{item.content}</Text>
            {showTranslations[item.id] && item.translation ? <Text variant="caption" color={mine ? colors.onPrimary : 'textMuted'} style={{ marginTop: 6, opacity: 0.9 }}>{item.translation}</Text> : null}
          </View>
        </View>
        {!mine ? (
          <View style={{ flexDirection: 'row', gap: 4, marginLeft: 42 }}>
            {target ? <AudioButton text={item.content} lang={target} label={t('tutor.listen')} /> : null}
            {item.translation ? <IconButton icon="translate" size={18} label={showTranslations[item.id] ? t('tutor.hideTranslation') : t('tutor.showTranslation')} selected={!!showTranslations[item.id]} onPress={() => setShowTranslations((s) => ({ ...s, [item.id]: !s[item.id] }))} /> : null}
          </View>
        ) : null}
        {item.corrections.map((c, i) => (
          <View key={i} style={{ maxWidth: '88%', paddingVertical: 10, paddingHorizontal: 12, borderRadius: radius.md, backgroundColor: colors.highlightSoft, borderLeftWidth: 3, borderLeftColor: colors.accent, gap: 3 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Icon name="pen" size={16} color={colors.accent} />
              <Text variant="caption" color="accent" weight="700">{t('tutor.correction')}</Text>
            </View>
            <Text variant="callout"><Text variant="callout" style={{ textDecorationLine: 'line-through' }}>{c.original}</Text> → <Text variant="callout" weight="700">{c.corrected}</Text></Text>
            {c.explanation ? <Text variant="caption" color="textMuted">{c.explanation}</Text> : null}
          </View>
        ))}
      </View>
    );
  };

  const last = q.data?.messages[q.data.messages.length - 1];
  const suggestions = last?.role === 'assistant' ? last.suggestions : [];

  return (
    <Screen
      back
      scroll={false}
      keyboard
      title={q.data?.title || t('tabs.tutor')}
      subtitle={q.data ? t(`tutor.mode.${q.data.mode}`) : undefined}
      right={q.data && !finished && q.data.messages.some((m) => m.role === 'user') ? <Button size="sm" variant="ghost" label={t('tutor.finish')} onPress={() => setConfirmFinish(true)} loading={finish.isPending} /> : undefined}
      footer={
        q.data && !finished ? (
          <View style={{ gap: 8 }}>
            {!online ? <Notice tone="warning" message={t('tutor.offlineBody')} /> : limitReached ? <Notice tone="warning" message={t('tutor.limitReached')} /> : null}
            {suggestions.length ? (
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
                {suggestions.slice(0, 3).map((s, i) => <Chip key={i} size="sm" label={s} onPress={() => setDraft(s)} accessibilityLabel={t('tutor.useSuggestion', { text: s })} />)}
              </View>
            ) : null}
            {target ? <SpecialCharBar lang={target} onInsert={(ch) => { const r = insertAt(draft, sel.current, ch); sel.current = { start: r.cursor, end: r.cursor }; setDraft(r.value); input.current?.focus(); }} /> : null}
            <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 8 }}>
              <TextInput
                ref={input}
                value={draft}
                onChangeText={setDraft}
                onSelectionChange={(e) => { sel.current = e.nativeEvent.selection; }}
                placeholder={t('tutor.placeholder')}
                placeholderTextColor={colors.textSubtle}
                accessibilityLabel={t('tutor.messageLabel')}
                multiline
                maxLength={1000}
                editable={online && !limitReached}
                onKeyPress={(e) => {
                  const ne = e.nativeEvent as { key: string; shiftKey?: boolean };
                  if (Platform.OS === 'web' && ne.key === 'Enter' && !ne.shiftKey) {
                    (e as unknown as { preventDefault: () => void }).preventDefault();
                    submit();
                  }
                }}
                {...({ lang: locale } as object)}
                style={[{ flex: 1, minHeight: 44, maxHeight: 120, borderWidth: 1.5, borderColor: colors.border, borderRadius: radius.md, paddingHorizontal: 12, paddingVertical: 10, color: colors.text, backgroundColor: colors.surface, ...type('body') }, { outlineStyle: 'none' } as object]}
              />
              <IconButton icon="send" variant="filled" label={t('tutor.send')} onPress={submit} disabled={!draft.trim() || send.isPending || !online || limitReached} testID="tutor-send" />
            </View>
          </View>
        ) : finished ? (
          <Button label={t('tutor.viewResults')} onPress={() => router.push({ pathname: '/tutor/results/[id]', params: { id: id! } })} />
        ) : undefined
      }>
      <QueryView query={q}>
        {(c) => (
          <FlatList
            ref={list}
            data={c.messages}
            keyExtractor={(m) => m.id}
            renderItem={renderMessage}
            contentContainerStyle={{ paddingVertical: 12 }}
            onContentSizeChange={() => list.current?.scrollToEnd({ animated: false })}
            ListEmptyComponent={<EmptyState compact icon="tutor" title={t('tutor.emptyChatTitle')} message={t('tutor.emptyChatBody')} />}
            ListFooterComponent={
              pending ? (
                <View style={{ gap: 8, marginBottom: 12 }}>
                  <View style={{ alignSelf: 'flex-end', maxWidth: '88%', paddingHorizontal: 14, paddingVertical: 12, borderRadius: radius.lg, borderBottomRightRadius: 6, backgroundColor: colors.primary, opacity: 0.7 }}><Text color={colors.onPrimary}>{pending}</Text></View>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <Illustration name="tomo-think" width={44} />
                    <Text variant="caption" color="textMuted" accessibilityLiveRegion="polite">{t('tutor.thinking')}</Text>
                  </View>
                </View>
              ) : undefined
            }
          />
        )}
      </QueryView>
      <Dialog
        visible={confirmFinish}
        title={t('tutor.finishTitle')}
        message={t('tutor.finishBody')}
        onDismiss={() => setConfirmFinish(false)}
        actions={[
          { label: t('common.cancel'), variant: 'ghost', onPress: () => setConfirmFinish(false) },
          { label: t('tutor.finish'), onPress: () => { setConfirmFinish(false); finish.mutate(); } },
        ]}
      />
    </Screen>
  );
}
