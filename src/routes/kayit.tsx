import { SignupPage } from "@/features/signup/SignupPage"
import { pageMeta } from "@/seo/meta"

export function meta() {
  return pageMeta({
    title: "Ücretsiz Deneme Başlatın",
    description:
      "Restozi hesabınızı dakikalar içinde oluşturun. 15 gün boyunca tüm özellikler açık; kredi kartı gerekmez, taahhüt yoktur.",
    path: "/kayit",
  })
}

export default SignupPage
