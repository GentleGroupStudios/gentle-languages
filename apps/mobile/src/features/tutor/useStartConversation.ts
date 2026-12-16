import type { AiMode } from '@gentle/shared';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { api } from '@/api';
import { errorMessageKey } from '@/api/errors';
import { toast } from '@/components/ui';

/** Create an AI conversation and open it. */
export function useStartConversation(courseId: string | null) {
  const { t } = useTranslation();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (v: { mode: AiMode; scenarioId?: string | null; topic?: string | null }) => api.ai.create({ courseId: courseId!, ...v }),
    onSuccess: (conv) => {
      qc.setQueryData(['ai', 'conversation', conv.id], conv);
      void qc.invalidateQueries({ queryKey: ['ai', 'conversations'] });
      router.push({ pathname: '/tutor/chat/[id]', params: { id: conv.id } });
    },
    onError: (e) => toast(t(errorMessageKey(e)), 'danger'),
  });
}
