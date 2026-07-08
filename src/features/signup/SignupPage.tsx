import { useEffect, useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Loader2,
  PartyPopper,
} from "lucide-react"
import { useForm } from "react-hook-form"
import { Link, useSearchParams } from "react-router"
import { toast } from "sonner"
import { z } from "zod"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { businessTypes } from "@/content/business-types"
import { plans } from "@/content/pricing"
import { APP_URL } from "@/content/site"
import { getApiErrorMessage } from "@/lib/api/client"
import type { SubscriptionResponse } from "@/lib/api/subscriptions"
import { cn, formatCurrency } from "@/lib/utils"
import { useSignup } from "./use-signup"

const signupSchema = z.object({
  firmName: z.string().min(2, "İşletme adını yazın"),
  businessType: z.string().min(1, "İşletme türünü seçin"),
  branchCount: z
    .number("Şube sayısını yazın")
    .min(1, "En az 1 şube")
    .max(500, "En fazla 500"),
  city: z.string().min(2, "Şehri yazın"),
  planId: z.string().min(1, "Bir paket seçin"),
  billingPeriod: z.enum(["monthly", "yearly"]),
  fullName: z.string().min(2, "Adınızı ve soyadınızı yazın"),
  email: z.email("Geçerli bir e-posta adresi yazın"),
  phone: z
    .string()
    .min(10, "Geçerli bir telefon numarası yazın")
    .regex(/^[0-9+() -]+$/, "Geçerli bir telefon numarası yazın"),
  password: z.string().min(8, "En az 8 karakter olmalı"),
  termsAccepted: z.literal(true, "Devam etmek için sözleşmeyi onaylayın"),
})

type SignupForm = z.infer<typeof signupSchema>

const steps = [
  { title: "İşletme", fields: ["firmName", "businessType", "branchCount", "city"] },
  { title: "Paket", fields: ["planId", "billingPeriod"] },
  { title: "Hesap", fields: ["fullName", "email", "phone", "password", "termsAccepted"] },
] as const

export function SignupPage() {
  const [searchParams] = useSearchParams()
  const [step, setStep] = useState(0)
  const [result, setResult] = useState<SubscriptionResponse | null>(null)
  const signup = useSignup()

  const form = useForm<SignupForm>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      firmName: "",
      businessType: "",
      branchCount: 1,
      city: "",
      planId: "standart",
      billingPeriod: "monthly",
      fullName: "",
      email: "",
      phone: "",
      password: "",
      termsAccepted: false as unknown as true,
    },
  })

  // ?plan= parametresi hydration sonrası uygulanır; prerender edilen HTML
  // ile ilk client render'ın aynı kalması için başlangıç değerine yazılmaz.
  useEffect(() => {
    const plan = searchParams.get("plan")
    if (plan && plans.some((p) => p.id === plan)) {
      form.setValue("planId", plan)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const values = form.watch()
  const selectedPlan = plans.find((p) => p.id === values.planId) ?? plans[1]
  const monthlyShown =
    values.billingPeriod === "yearly"
      ? selectedPlan.yearlyMonthlyPrice
      : selectedPlan.monthlyPrice

  async function nextStep() {
    const valid = await form.trigger([...steps[step].fields])
    if (valid) setStep((s) => s + 1)
  }

  function onSubmit(data: SignupForm) {
    signup.mutate(data, {
      onSuccess: (res) => setResult(res),
      onError: (error) => {
        toast.error(
          getApiErrorMessage(
            error,
            "Kayıt tamamlanamadı. Lütfen tekrar deneyin veya bizi arayın.",
          ),
        )
      },
    })
  }

  if (result) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center gap-5 px-4 py-24 text-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-success/15 text-success">
          <PartyPopper className="size-7" />
        </span>
        <h1 className="text-3xl font-bold">Hesabınız hazır!</h1>
        <p className="text-muted-foreground">
          Firma kodunuz{" "}
          <span className="font-mono font-medium text-foreground">
            {result.firmCode}
          </span>
          . 15 günlük ücretsiz denemeniz başladı; giriş bilgileriniz e-posta
          adresinize gönderildi.
        </p>
        <Button
          size="lg"
          asChild
          className="bg-brand text-brand-foreground hover:bg-brand/90"
        >
          <a href={result.loginUrl || APP_URL}>Panele Git</a>
        </Button>
      </div>
    )
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.4fr_1fr]">
      <div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Ücretsiz denemenizi başlatın
        </h1>
        <p className="mt-2 text-muted-foreground">
          15 gün boyunca tüm özellikler açık. Kredi kartı gerekmez, taahhüt
          yoktur.
        </p>

        <ol className="mt-8 mb-8 flex items-center gap-2">
          {steps.map((s, i) => (
            <li key={s.title} className="flex flex-1 items-center gap-2">
              <span
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-medium",
                  i < step && "bg-success text-success-foreground",
                  i === step && "bg-brand text-brand-foreground",
                  i > step && "bg-muted text-muted-foreground",
                )}
              >
                {i < step ? <Check className="size-3.5" /> : i + 1}
              </span>
              <span
                className={cn(
                  "text-sm",
                  i === step ? "font-medium" : "text-muted-foreground",
                )}
              >
                {s.title}
              </span>
              {i < steps.length - 1 ? (
                <span className="h-px flex-1 bg-border" />
              ) : null}
            </li>
          ))}
        </ol>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col gap-5"
          >
            {step === 0 ? (
              <>
                <FormField
                  control={form.control}
                  name="firmName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>İşletme adı</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Örn. Sahil Balık Evi"
                          autoFocus
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="businessType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>İşletme türü</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Seçin" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {businessTypes.map((b) => (
                            <SelectItem key={b.slug} value={b.slug}>
                              {b.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="branchCount"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Şube sayısı</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            min={1}
                            {...field}
                            value={
                              Number.isNaN(field.value) ? "" : field.value
                            }
                            onChange={(e) =>
                              field.onChange(e.target.valueAsNumber)
                            }
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="city"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Şehir</FormLabel>
                        <FormControl>
                          <Input placeholder="Örn. İzmir" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </>
            ) : null}

            {step === 1 ? (
              <>
                <FormField
                  control={form.control}
                  name="billingPeriod"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Ödeme dönemi</FormLabel>
                      <div className="grid grid-cols-2 gap-2">
                        {(
                          [
                            { id: "monthly", label: "Aylık" },
                            { id: "yearly", label: "Yıllık — 2 ay hediye" },
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => field.onChange(opt.id)}
                            className={cn(
                              "rounded-lg border px-4 py-3 text-sm font-medium transition-colors",
                              field.value === opt.id
                                ? "border-brand bg-brand-soft"
                                : "hover:bg-accent",
                            )}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="planId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Paket</FormLabel>
                      <div className="flex flex-col gap-2">
                        {plans.map((plan) => (
                          <button
                            key={plan.id}
                            type="button"
                            onClick={() => field.onChange(plan.id)}
                            className={cn(
                              "flex items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left transition-colors",
                              field.value === plan.id
                                ? "border-brand bg-brand-soft"
                                : "hover:bg-accent",
                            )}
                          >
                            <span>
                              <span className="flex items-center gap-2 text-sm font-medium">
                                {plan.name}
                                {plan.popular ? (
                                  <Badge variant="secondary">Popüler</Badge>
                                ) : null}
                              </span>
                              <span className="text-xs text-muted-foreground">
                                {plan.audience}
                              </span>
                            </span>
                            <span className="font-mono text-sm tabular-nums">
                              {formatCurrency(
                                values.billingPeriod === "yearly"
                                  ? plan.yearlyMonthlyPrice
                                  : plan.monthlyPrice,
                              )}
                              /ay
                            </span>
                          </button>
                        ))}
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </>
            ) : null}

            {step === 2 ? (
              <>
                <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Ad Soyad</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Yetkili adı soyadı"
                          autoFocus
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>E-posta</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="ornek@isletme.com"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Telefon</FormLabel>
                        <FormControl>
                          <Input
                            type="tel"
                            placeholder="05xx xxx xx xx"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Şifre</FormLabel>
                      <FormControl>
                        <Input
                          type="password"
                          placeholder="En az 8 karakter"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="termsAccepted"
                  render={({ field }) => (
                    <FormItem>
                      <div className="flex items-start gap-3">
                        <FormControl>
                          <Checkbox
                            checked={field.value === true}
                            onCheckedChange={field.onChange}
                            className="mt-0.5"
                          />
                        </FormControl>
                        <FormLabel className="text-sm leading-snug font-normal text-muted-foreground">
                          Kullanıcı sözleşmesini ve KVKK aydınlatma metnini
                          okudum, kabul ediyorum.
                        </FormLabel>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </>
            ) : null}

            <div className="mt-2 flex items-center justify-between">
              {step > 0 ? (
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setStep((s) => s - 1)}
                >
                  <ArrowLeft className="size-4" />
                  Geri
                </Button>
              ) : (
                <span />
              )}
              {step < steps.length - 1 ? (
                <Button
                  type="button"
                  onClick={nextStep}
                  className="bg-brand text-brand-foreground hover:bg-brand/90"
                >
                  Devam Et
                  <ArrowRight className="size-4" />
                </Button>
              ) : (
                <Button
                  type="submit"
                  disabled={signup.isPending}
                  className="bg-brand text-brand-foreground hover:bg-brand/90"
                >
                  {signup.isPending ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : null}
                  Denemeyi Başlat
                </Button>
              )}
            </div>
          </form>
        </Form>
      </div>

      {/* Fiş motifli kayıt özeti */}
      <aside className="lg:pt-24">
        <div className="mx-auto w-full max-w-xs font-mono text-sm">
          <div className="receipt-perf-top" aria-hidden />
          <div className="receipt-paper flex flex-col gap-3 px-5 py-6">
            <div className="border-b border-dashed border-receipt-foreground/25 pb-3 text-center">
              <p className="font-medium tracking-widest">RESTOZI</p>
              <p className="text-xs opacity-60">Kayıt Özeti</p>
            </div>
            <dl className="flex flex-col gap-2">
              <div className="flex justify-between gap-2">
                <dt className="opacity-60">İşletme</dt>
                <dd className="truncate text-right">
                  {values.firmName || "—"}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="opacity-60">Tür</dt>
                <dd className="text-right">
                  {businessTypes.find((b) => b.slug === values.businessType)
                    ?.name ?? "—"}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="opacity-60">Şube</dt>
                <dd className="tabular-nums">{values.branchCount || 1}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="opacity-60">Paket</dt>
                <dd>{selectedPlan.name}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="opacity-60">Dönem</dt>
                <dd>{values.billingPeriod === "yearly" ? "Yıllık" : "Aylık"}</dd>
              </div>
            </dl>
            <div className="flex justify-between border-t border-dashed border-receipt-foreground/25 pt-3 font-medium">
              <span>Deneme sonrası</span>
              <span className="tabular-nums">
                {formatCurrency(monthlyShown)}/ay
              </span>
            </div>
            <div className="flex justify-between text-success">
              <span>İlk 15 gün</span>
              <span className="tabular-nums">₺0</span>
            </div>
          </div>
          <div className="receipt-perf-bottom" aria-hidden />
        </div>
        <p className="mt-4 text-center text-xs text-muted-foreground">
          Zaten hesabınız var mı?{" "}
          <a href={APP_URL} className="underline hover:text-foreground">
            Giriş yapın
          </a>{" "}
          ·{" "}
          <Link to="/fiyatlar" className="underline hover:text-foreground">
            Paket detayları
          </Link>
        </p>
      </aside>
    </div>
  )
}
