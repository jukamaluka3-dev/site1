"use client"

import { useEffect } from "react"
import ScrollExpandMedia from "./scroll-expand-media"

interface VideoContent {
  src: string
  poster?: string
  background: string
  title: string
  subtitle: string
  scrollToExpand: string
  description: string
}

const videoContent: { [key: string]: VideoContent } = {
  lucro5x: {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/V%C3%ADdeo%20do%20WhatsApp%20de%202025-08-16%20%C3%A0%28s%29%2022.12.34_fab11119-9BwTCz2lwXYNYZM7FbqectWo4bJxTg.mp4",
    poster: "/trading-setup-1.jpg",
    background: "/trading-setup-1.jpg",
    title: "Lucro 5x Maior",
    subtitle: "em 7 Dias",
    scrollToExpand: "Role para Expandir",
    description:
      "Descubra como Pedro Coden conseguiu multiplicar seus lucros por 5 em apenas uma semana usando estratégias avançadas de Smart Money Concepts.",
  },
  estrategia: {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/V%C3%ADdeo%20do%20WhatsApp%20de%202025-08-16%20%C3%A0%28s%29%2022.12.14_e7aa55fc-Y2EIPP5Lwtdjeb0GLwmxzAkqbm4HaX.mp4",
    poster: "/trading-setup-2.jpg",
    background: "/trading-setup-2.jpg",
    title: "Estratégia dos",
    subtitle: "Milionários",
    scrollToExpand: "Role para Expandir",
    description:
      "Aprenda os segredos que apenas os grandes players do mercado conhecem e como aplicar essas estratégias para gerar resultados consistentes.",
  },
}

export const LucroVideo = () => {
  const video = videoContent.lucro5x

  useEffect(() => {
    window.scrollTo(0, 0)
    const resetEvent = new Event("resetSection")
    window.dispatchEvent(resetEvent)
  }, [])

  return (
    <div className="min-h-screen">
      <ScrollExpandMedia
        mediaType="video"
        mediaSrc={video.src}
        posterSrc={video.poster}
        bgImageSrc={video.background}
        title={`${video.title} ${video.subtitle}`}
        date="Método SMC"
        scrollToExpand={video.scrollToExpand}
        textBlend
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 text-white">
            {video.title} {video.subtitle}
          </h2>
          <p className="text-lg mb-8 text-gray-300 leading-relaxed">{video.description}</p>
          <div className="flex justify-center">
            <button className="bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-bold py-4 px-8 rounded-full hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-cyan-400/25">
              QUERO APRENDER AGORA
            </button>
          </div>
        </div>
      </ScrollExpandMedia>
    </div>
  )
}

export const EstrategiaVideo = () => {
  const video = videoContent.estrategia

  useEffect(() => {
    window.scrollTo(0, 0)
    const resetEvent = new Event("resetSection")
    window.dispatchEvent(resetEvent)
  }, [])

  return (
    <div className="min-h-screen">
      <ScrollExpandMedia
        mediaType="video"
        mediaSrc={video.src}
        posterSrc={video.poster}
        bgImageSrc={video.background}
        title={`${video.title} ${video.subtitle}`}
        date="Método SMC"
        scrollToExpand={video.scrollToExpand}
        textBlend
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 text-white">
            {video.title} {video.subtitle}
          </h2>
          <p className="text-lg mb-8 text-gray-300 leading-relaxed">{video.description}</p>
          <div className="flex justify-center">
            <button className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold py-4 px-8 rounded-full hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-yellow-400/25">
              GARANTIR MINHA VAGA
            </button>
          </div>
        </div>
      </ScrollExpandMedia>
    </div>
  )
}
