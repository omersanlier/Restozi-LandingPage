import { createBrowserRouter, Navigate } from "react-router-dom"

import { SiteLayout } from "@/components/layout/SiteLayout"
import { SignupPage } from "@/features/signup/SignupPage"
import { AboutPage } from "@/pages/AboutPage"
import { BusinessTypePage } from "@/pages/BusinessTypePage"
import { ContactPage } from "@/pages/ContactPage"
import { FaqPage } from "@/pages/FaqPage"
import { FeaturePage } from "@/pages/FeaturePage"
import { HomePage } from "@/pages/HomePage"
import { PricingPage } from "@/pages/PricingPage"

export const router = createBrowserRouter([
  {
    element: <SiteLayout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/fiyatlar", element: <PricingPage /> },
      { path: "/ozellikler/:slug", element: <FeaturePage /> },
      { path: "/isletmeler/:slug", element: <BusinessTypePage /> },
      { path: "/hakkimizda", element: <AboutPage /> },
      { path: "/iletisim", element: <ContactPage /> },
      { path: "/sss", element: <FaqPage /> },
      { path: "/kayit", element: <SignupPage /> },
      { path: "*", element: <Navigate to="/" replace /> },
    ],
  },
])
