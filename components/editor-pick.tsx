import { Badge } from "@/components/ui/badge"

interface EditorPickProps {
  title: string
  tags: string[]
  image: string
}

export function EditorPick({ title, tags, image }: EditorPickProps) {
  return (
    <div className="group cursor-pointer flex gap-4 p-4 rounded-lg hover:bg-muted/50 transition-colors">
      <div className="flex-shrink-0">
        <img src={image || "/placeholder.svg"} alt={title} className="w-20 h-20 object-cover rounded-lg" />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-sm leading-tight mb-2 text-balance group-hover:text-primary transition-colors">
          {title}
        </h4>
        <div className="flex flex-wrap gap-1">
          {tags.map((tag, index) => (
            <Badge key={index} className="text-xs bg-primary text-primary-foreground hover:bg-primary/90">
              {tag}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  )
}
