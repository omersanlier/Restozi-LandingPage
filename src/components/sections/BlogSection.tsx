import { Clock } from "lucide-react"

import { Section, SectionHeading } from "@/components/sections/Section"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { blogPosts } from "@/content/blog"

export function BlogSection() {
  return (
    <Section className="border-y bg-muted/40">
      <SectionHeading
        title="İşletmenize Değer Katacak Yazılar"
        lead="Restoran yönetimi, maliyet kontrolü ve büyüme üzerine pratik rehberler."
      />
      <div className="grid gap-4 md:grid-cols-3">
        {blogPosts.map((post) => (
          <Card key={post.slug}>
            <CardContent className="flex h-full flex-col gap-3">
              <div className="flex items-center justify-between">
                <Badge variant="secondary">{post.category}</Badge>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="size-3" />
                  {post.readingMinutes} dk
                </span>
              </div>
              <h3 className="font-semibold text-balance">{post.title}</h3>
              <p className="flex-1 text-sm text-muted-foreground">
                {post.excerpt}
              </p>
              <span className="text-xs text-muted-foreground">
                Yakında blog'da
              </span>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  )
}
