import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation } from "@tanstack/react-query"
import { Loader2, Mail, MapPin, MessageCircle, Phone } from "lucide-react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"

import { Section, SectionHeading } from "@/components/sections/Section"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { CONTACT } from "@/content/site"
import { getApiErrorMessage } from "@/lib/api/client"
import { subscriptionsApi } from "@/lib/api/subscriptions"

const callbackSchema = z.object({
  fullName: z.string().min(2, "Adınızı ve soyadınızı yazın"),
  phone: z
    .string()
    .min(10, "Geçerli bir telefon numarası yazın")
    .regex(/^[0-9+() -]+$/, "Geçerli bir telefon numarası yazın"),
  firmName: z.string().optional(),
  note: z.string().optional(),
})

type CallbackForm = z.infer<typeof callbackSchema>

export function ContactPage() {
  const form = useForm<CallbackForm>({
    resolver: zodResolver(callbackSchema),
    defaultValues: { fullName: "", phone: "", firmName: "", note: "" },
  })

  const callbackMutation = useMutation({
    mutationFn: subscriptionsApi.requestCallback,
    onSuccess: () => {
      toast.success("Talebiniz alındı. En kısa sürede sizi arayacağız.")
      form.reset()
    },
    onError: (error) => {
      toast.error(
        getApiErrorMessage(
          error,
          "Talebiniz iletilemedi. Lütfen bizi telefonla arayın.",
        ),
      )
    },
  })

  return (
    <Section>
      <SectionHeading
        title="İletişim"
        lead="Formu bırakın sizi arayalım; ya da doğrudan ulaşın."
      />
      <div className="mx-auto grid max-w-4xl gap-8 lg:grid-cols-[1fr_1.2fr]">
        <div className="flex flex-col gap-4">
          <a
            href={CONTACT.phoneHref}
            className="flex items-center gap-3 rounded-xl border bg-card p-4 transition-colors hover:border-brand/50"
          >
            <Phone className="size-5 text-brand" />
            <div>
              <p className="text-sm font-medium">Telefon</p>
              <p className="text-sm text-muted-foreground">{CONTACT.phone}</p>
            </div>
          </a>
          <a
            href={CONTACT.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 rounded-xl border bg-card p-4 transition-colors hover:border-brand/50"
          >
            <MessageCircle className="size-5 text-brand" />
            <div>
              <p className="text-sm font-medium">WhatsApp</p>
              <p className="text-sm text-muted-foreground">
                Mesaj yazın, hemen dönelim
              </p>
            </div>
          </a>
          <a
            href={`mailto:${CONTACT.email}`}
            className="flex items-center gap-3 rounded-xl border bg-card p-4 transition-colors hover:border-brand/50"
          >
            <Mail className="size-5 text-brand" />
            <div>
              <p className="text-sm font-medium">E-posta</p>
              <p className="text-sm text-muted-foreground">{CONTACT.email}</p>
            </div>
          </a>
          <div className="flex items-start gap-3 rounded-xl border bg-card p-4">
            <MapPin className="mt-0.5 size-5 shrink-0 text-brand" />
            <div>
              <p className="text-sm font-medium">Adres</p>
              <p className="text-sm text-muted-foreground">
                {CONTACT.address}
              </p>
            </div>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Sizi Arayalım</CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit((values) =>
                  callbackMutation.mutate(values),
                )}
                className="flex flex-col gap-4"
              >
                <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Ad Soyad</FormLabel>
                      <FormControl>
                        <Input placeholder="Adınız ve soyadınız" {...field} />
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
                <FormField
                  control={form.control}
                  name="firmName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>İşletme adı (isteğe bağlı)</FormLabel>
                      <FormControl>
                        <Input placeholder="İşletmenizin adı" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="note"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Notunuz (isteğe bağlı)</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Size nasıl yardımcı olabiliriz?"
                          rows={3}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  disabled={callbackMutation.isPending}
                  className="bg-brand text-brand-foreground hover:bg-brand/90"
                >
                  {callbackMutation.isPending ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : null}
                  Arama Talebi Bırak
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </Section>
  )
}
