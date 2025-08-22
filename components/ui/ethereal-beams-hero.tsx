"use client"

import type React from "react"
import { ArrowRight, TrendingUp } from "lucide-react"

// ============================================================================
// BUTTON COMPONENT
// ============================================================================

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost"
  size?: "sm" | "lg"
  children: React.ReactNode
}

const Button = ({ variant = "default", size = "sm", className = "", children, ...props }: ButtonProps) => {
  const baseClasses =
    "inline-flex items-center justify-center font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20 disabled:pointer-events-none disabled:opacity-50"

  const variants = {
    default:
      "bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-black font-semibold",
    outline:
      "border border-cyan-400/50 bg-cyan-500/10 backdrop-blur-xl text-cyan-300 hover:bg-cyan-500/20 hover:border-cyan-400/70",
    ghost: "text-white/90 hover:text-white hover:bg-white/10",
  }

  const sizes = {
    sm: "h-9 px-4 py-2 text-sm",
    lg: "px-8 py-6 text-lg",
  }

  return (
    <button
      className={`group relative overflow-hidden rounded-full ${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      <span className="relative z-10 flex items-center">{children}</span>
      <div className="absolute inset-0 -top-2 -bottom-2 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
    </button>
  )
}

// ============================================================================
// MAIN SMC HERO COMPONENT
// ============================================================================

export default function SMCEtherealHero() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0d0d0d]">
      {/* CSS Ethereal Beams Background */}
      <div className="absolute inset-0 z-0">
        <div className="ethereal-beams-container">
          {/* Animated beam lines */}
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="ethereal-beam"
              style={{
                left: `${i * 8 + 10}%`,
                animationDelay: `${i * 0.2}s`,
                transform: `rotate(${43 + i * 2}deg)`,
              }}
            />
          ))}

          {/* Floating particles */}
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={`particle-${i}`}
              className="ethereal-particle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex min-h-screen items-center">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            {/* Badge */}
            <div className="mb-8 inline-flex items-center rounded-full bg-cyan-500/20 backdrop-blur-xl border border-cyan-400/50 px-6 py-3 text-sm text-cyan-300 animate-fade-in-up">
              <TrendingUp className="mr-2 h-4 w-4 text-cyan-400" />
              {"Método Exclusivo SMC - Pedro Coden"}
            </div>

            {/* Main Heading */}
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl font-serif animate-fade-in-up animate-delay-200">
               Transforme R$ 1.000 em um <span className="text-gradient-animate">RENDA EXTRA </span> 
              <br />
              <span className="text-3xl sm:text-4xl lg:text-5xl text-gray-300">com Smart Money Concepts</span>
            </h1>

            {/* Subtitle */}
            <p className="mb-10 text-lg leading-8 text-white/80 sm:text-xl lg:text-2xl max-w-3xl mx-auto animate-fade-in-up animate-delay-400">
              {"Descubra o método EXATO que Pedro Coden usa para gerar R$ 9.300+ por mês operando apenas 2 horas por dia com Smart Money Concepts\n\n"}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-fade-in-up animate-delay-600">
              <Button size="lg" className="shadow-2xl shadow-cyan-500/25 font-semibold btn-premium">
                QUERO COMEÇAR A LUCRAR - R$ 47
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg" className="font-semibold bg-transparent btn-premium">
                ACESSO VIP + GRUPO EXCLUSIVO - R$ 97
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto animate-fade-in-up animate-delay-800">
              <div className="text-center group hover:scale-105 transition-transform hover-lift">
                <div className="text-3xl font-bold text-cyan-400 mb-2 group-hover:text-cyan-300 animate-count-up">
                  R$ 100K+
                </div>
                <div className="text-white/60 text-sm">Patrimônio Atual</div>
              </div>
              <div className="text-center group hover:scale-105 transition-transform hover-lift">
                <div className="text-3xl font-bold text-yellow-400 mb-2 group-hover:text-yellow-300 animate-count-up">
                  92%
                </div>
                <div className="text-white/60 text-sm">Taxa de Acerto</div>
              </div>
              <div className="text-center group hover:scale-105 transition-transform hover-lift">
                <div className="text-3xl font-bold text-green-400 mb-2 group-hover:text-green-300 animate-count-up">
                  2h/dia
                </div>
                <div className="text-white/60 text-sm">Tempo de Operação</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gradient Overlay for better text readability */}
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#0d0d0d]/80 via-transparent to-[#0d0d0d]/60" />
    </div>
  )
}
