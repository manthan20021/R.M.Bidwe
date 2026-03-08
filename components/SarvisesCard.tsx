import { Card, CardContent } from "@/components/ui/card"
import { constants } from "buffer";
import { ArrowRight } from "lucide-react"
import Image from "next/image";
import Link from "next/link"

interface FeatureCardData {
  icon: string;
  heading: string;
  subtext: string;
}

export default function FeatureCard({data1}: {data1: FeatureCardData}) {
  
  const {icon, heading, subtext} = data1

  const message = encodeURIComponent(
    "Hi Manthan, tell me about your Solutions"
  );

  return (
    <Card className="w-[272px] h-[309px] p-6 sm:mb-0 mb-10 flex flex-col justify-between">
       
        {/* Icon */}
        <div className="w-10 h-10 flex items-center justify-center rounded-md bg-gray-100">
           <Image
        width={24}
        height={24}
        alt="icon"
        src={icon}
        />
        
        </div>

        {/* Heading */}
        <h3 className="text-lg font-bold">
          {heading}
        </h3>

        {/* Subtext */}
        <p className="text-sm text-gray-500">
          {subtext}
        </p>

    

      {/* Learn More Link */}
     
          <a
            href={`https://wa.me/8600581048?text=${message}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600"
            >
        Learn More →
      </a>

    </Card>
  )
}