import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface TrendingArticleProps {
  title: string
  excerpt: string
  category: string
  date: string
  image: string
  large?: boolean
}

export function TrendingArticle({ title, excerpt, category, date, image, large = false }: TrendingArticleProps) {
  return (
    <Card
      className={`group cursor-pointer overflow-hidden border-0 shadow-md hover:shadow-lg transition-all duration-300 ${large ? "col-span-2" : ""}`}
    >
      <div className="relative">
        <img
          src={image || "/placeholder.svg"}
          alt={title}
          className={`w-full object-cover transition-transform duration-300 group-hover:scale-105 ${large ? "h-80" : "h-48"}`}
        />
        <div className="absolute top-4 left-4">
          <Badge className="bg-primary text-primary-foreground font-medium">{category}</Badge>
        </div>
        {large && <div className="absolute inset-0 bg-black/70" />}
        {large && (
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <h2 className="text-3xl font-bold mb-2 text-balance leading-tight">{title}</h2>
            <p className="text-white mb-4 text-lg text-pretty">{excerpt}</p>
            <p className="text-white text-sm">{date}</p>
          </div>
        )}
      </div>
      {!large && (
        <CardContent className="p-6">
          <h3 className="text-xl font-bold mb-2 text-balance leading-tight group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-muted-foreground mb-4 text-pretty">{excerpt}</p>
          <p className="text-sm text-muted-foreground">{date}</p>
        </CardContent>
      )}
    </Card>
  )
}
