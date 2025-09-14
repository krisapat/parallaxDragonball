// app/components/CardCarecter.tsx
"use client"

import Image from "next/image"
import { Card, CardHeader, CardContent } from "@/components/ui/card"
import { Sparkles } from "lucide-react"
import { useState } from "react"

interface CardProps {
  src: string
  name: string
  colorGradient: string
  color: string
}

export default function CardCarecter({ src, name, color, colorGradient }: CardProps) {
  const [hovered, setHovered] = useState(false)

  return (
    <Card
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`
        relative z-10 w-full h-full rounded-3xl border border-white/20  
        bg-gradient-to-br ${colorGradient} 
        backdrop-blur-xl shadow-2xl flex flex-col md:flex-row items-center 
        justify-between overflow-hidden transition-transform duration-500
        hover:scale-105
      `}
      style={{
        boxShadow: hovered
          ? `
      0 0 40px 10px var(--tw-color-${color}),
      0 0 80px 30px var(--tw-color-${color}),
      0 0 120px 60px var(--tw-color-${color})
    `
          : "0 0 20px rgba(0,0,0,0.6)",
      }}
    >
      {/* Header */}
      <CardHeader className="flex flex-col items-center space-y-4 p-6 w-full ">
        <div className="relative w-56 h-28 md:w-64 md:h-32 rounded-md overflow-hidden shadow-lg ring-4 ring-white/40">
          <Image src={src} alt={name} fill className="object-cover rounded-mdm" />
        </div>
        <h2 className="text-2xl font-extrabold text-white drop-shadow-xl flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-yellow-300" />
          {name}
        </h2>
        {/* Content */}
        <CardContent className="flex flex-col justify-center text-center md:text-left text-base text-white/90 px-6 pb-6">
          <p className="leading-relaxed drop-shadow-xl">
            A legendary warrior from the Dragon Ball universe. Strong, determined,
            and always ready to protect the world.
          </p>
        </CardContent>
      </CardHeader>


    </Card>
  )
}
