import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"
import Image from "next/image"

type TestimonialProps = {
  name: string
  image: string
  review: string
  rating: number
}

export default function TestimonialCard({
  name,
  image,
  review,
  rating,
}: TestimonialProps) {
  return (
    <Card className="w-[272px] p-6 mb-8">
      <CardContent className="p-0 flex flex-col gap-4">
        
        {/* Stars */}
        <div className="flex gap-1">
          {[...Array(rating)].map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          ))}
        </div>

        {/* Review */}
        <p className="text-sm text-gray-600">
          "{review}"
        </p>

        {/* Client Info */}
        <div className="flex items-center gap-3 mt-2">
          <Image
            src={image}
            alt={name}
            width={40}
            height={40}
            className="rounded-full"
          />

          <p className="font-semibold text-sm">{name}</p>
        </div>

      </CardContent>
    </Card>
  )
}