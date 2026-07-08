import {
  type RouteConfig,
  index,
  layout,
  route,
} from "@react-router/dev/routes"

export default [
  route("sitemap.xml", "routes/sitemap.ts"),
  layout("routes/site-layout.tsx", [
    index("routes/home.tsx"),
    route("fiyatlar", "routes/fiyatlar.tsx"),
    route("ozellikler/:slug", "routes/ozellik.tsx"),
    route("isletmeler/:slug", "routes/isletme.tsx"),
    route("hakkimizda", "routes/hakkimizda.tsx"),
    route("iletisim", "routes/iletisim.tsx"),
    route("sss", "routes/sss.tsx"),
    route("kayit", "routes/kayit.tsx"),
    route("*", "routes/not-found.tsx"),
  ]),
] satisfies RouteConfig
