import Image from "next/image"
import Link from "next/link"
import { Button } from "../ui/button"
import SwiperHero from "./SwiperHero"

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="fixed inset-0 z-[-10]">
        <Image
          src="/img/bg/hero.png"
          alt="Dragon Ball Universe Hero Image"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center w-full p-4">
        <div className="flex flex-col md:flex-row justify-between gap-4">
          <div className="w-full md:w-1/2 flex justify-center items-center">
            <SwiperHero />
          </div>
          <div className="w-full md:w-1/2 flex flex-col justify-center items-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 gradient-text animate-glow">
              Dragon Ball
            </h1>
            <p className="text-xl md:text-2xl text-foreground/90 mb-8 leading-relaxed">
              Enter the legendary universe of martial arts, transformations, and epic battles that have captivated fans for decades.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-in-right">
              <Button size="lg" asChild>
                <Link href="/characters">Meet the Warriors</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
