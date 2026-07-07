import { api } from "@/lib/api/client"

/**
 * Abonelik (self-service kayıt) altyapısı.
 * Backend tarafı hazır olduğunda bu uçlar Restozi API'sine bağlanır;
 * sözleşme ürün panelindeki firma/şube modeline göre tasarlandı.
 */

export type BillingPeriod = "monthly" | "yearly"

export interface SubscriptionRequest {
  /** Firma (işletme) bilgileri */
  firmName: string
  businessType: string
  branchCount: number
  city: string
  /** Yetkili ve hesap bilgileri */
  fullName: string
  email: string
  phone: string
  password: string
  /** Seçilen plan */
  planId: string
  billingPeriod: BillingPeriod
  /** KVKK / kullanıcı sözleşmesi onayı */
  termsAccepted: boolean
}

export interface SubscriptionResponse {
  firmCode: string
  trialEndsAt: string
  /** Panele ilk giriş için yönlendirme adresi */
  loginUrl: string
}

export interface CallbackRequest {
  fullName: string
  phone: string
  firmName?: string
  note?: string
}

export const subscriptionsApi = {
  /** Yeni firma kaydı + 15 günlük deneme aboneliği başlatır. */
  register: (body: SubscriptionRequest) =>
    api
      .post<SubscriptionResponse>("/onboarding/subscriptions", body)
      .then((r) => r.data),

  /** "Sizi Arayalım" talebi bırakır. */
  requestCallback: (body: CallbackRequest) =>
    api.post("/onboarding/callbacks", body).then((r) => r.data),
}
