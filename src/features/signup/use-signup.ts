import { useMutation } from "@tanstack/react-query"

import { subscriptionsApi } from "@/lib/api/subscriptions"

/** Firma kaydı + deneme aboneliği başlatma mutation'ı. */
export function useSignup() {
  return useMutation({
    mutationFn: subscriptionsApi.register,
  })
}
