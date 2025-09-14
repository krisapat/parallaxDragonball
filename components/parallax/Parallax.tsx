"use client"

import * as motion from "motion/react-client"
import type { Variants } from "motion/react"
import CardCarecter from "./CardCarecter"


interface Character {
  src: string
  name: string
  colorGradient: string
  coler: string
}

const characters: Character[] = [
  { src: "/img/animationCard/gokuui.png", name: "Goku UI", colorGradient: "from-gray-200 to-gray-400", coler: "gray-200" },
  { src: "/img/animationCard/vegrtaue.png", name: "Vegeta UE", colorGradient: "from-purple-500 to-pink-600", coler: "purple-500" },
  { src: "/img/animationCard/gohanb.png", name: "Gohan Beast", colorGradient: "from-gray-200 to-gray-400", coler: "gray-200" },
  { src: "/img/animationCard/broly.png", name: "Broly", colorGradient: "from-green-600 to-emerald-800", coler: "green-600" },
  { src: "/img/animationCard/piccoloo.png", name: "Piccolo", colorGradient: "from-orange-600 to-orange-700", coler: "orange-600" },
]

export default function ParallaxSection() {
  return (
    <div className="w-full flex flex-col items-center bg-gradient-to-tr from-orange-950 to-black py-10 px-4">
      <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary">
        Ultimate Power Levels
      </h2>
      <p className="text-xl md:text-2xl text-foreground/90 mb-8 leading-relaxed">
        Witness the incredible transformations and powers that define the strongest warriors in the multiverse.
      </p>
      {characters.map((char, index) => (
        <ProfileCharacter key={char.src} character={char} index={index} />
      ))}
    </div>
  )
}

function ProfileCharacter({ character }: { character: Character; index: number }) {
  return (
    <motion.section
      className="relative flex h-120 w-full max-w-md items-center justify-center"
      initial="offscreen"
      whileInView="onscreen"
      viewport={{ amount: 0.2, once: true }}
    >
      <motion.div variants={cardVariants} className="h-full w-full p-10">
        <CardCarecter src={character.src} name={character.name} colorGradient={character.colorGradient} color={character.coler} />
      </motion.div>
    </motion.section>
  )
}

const cardVariants: Variants = {
  offscreen: {
    opacity: 0,
    y: 200,
    scale: 0.9,
  },
  onscreen: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      bounce: 0.25,
      duration: 0.8,
    },
  },
}