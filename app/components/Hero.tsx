'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Terminal } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[90vh] items-center justify-center overflow-hidden bg-white">
      {/* 1. Background Visuals: Grid & Glow */}
      <div 
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" 
      />
      
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
        <div 
          className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#6366f1] to-[#a855f7] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" 
        />
      </div>

      <div className="mx-auto max-w-7xl px-6 pb-24 pt-10 text-center sm:pb-32 lg:px-8">
        
        {/* 2. Animated Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto mb-10 flex w-fit items-center gap-2 rounded-full border border-indigo-200/50 bg-indigo-50/50 px-4 py-1.5 text-sm font-semibold text-indigo-600 backdrop-blur-md transition-colors hover:bg-indigo-100/50"
        >
          <Sparkles size={14} className="animate-pulse" />
          <span>New: Ship faster with AI Workflows</span>
          <ArrowRight size={14} className="ml-1" />
        </motion.div>

        {/* 3. Hero Typography */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-4xl text-balance text-5xl font-extrabold tracking-tight text-slate-900 sm:text-7xl"
        >
          Build beautiful web apps{' '}
          <span className="relative inline-block">
            <span className="relative z-10 bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              at the speed of thought
            </span>
            <span className="absolute bottom-2 left-0 -z-10 h-3 w-full bg-indigo-100/60" />
          </span>
        </motion.h1>

        {/* 4. Subheading */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mx-auto mt-8 max-w-2xl text-pretty text-lg leading-8 text-slate-600 sm:text-xl"
        >
          A high-performance Next.js starter engineered for scale. Focus on your features, 
          not the boilerplate. Fully typed, fully optimized, and ready for production.
        </motion.p>

        {/* 5. Modern Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-12 flex flex-col items-center justify-center gap-5 sm:flex-row"
        >
          <a
            href="/get-started"
            className="group relative flex h-14 items-center justify-center gap-2 overflow-hidden rounded-2xl bg-slate-900 px-8 font-bold text-white transition-all hover:bg-slate-800 hover:shadow-[0_0_20px_rgba(99,102,241,0.3)] active:scale-95"
          >
            Get Started
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </a>
          
          <a
            href="/docs"
            className="group flex h-14 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-8 font-bold text-slate-700 transition-all hover:border-slate-300 hover:bg-slate-50 active:scale-95"
          >
            <Terminal size={18} className="text-slate-400 group-hover:text-indigo-600" />
            Documentation
          </a>
        </motion.div>

        {/* 6. Dashboard Preview (The "Social Proof" visual) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-20 flex justify-center"
        >
          <div className="relative rounded-2xl border border-slate-200 bg-slate-50/50 p-2 backdrop-blur-sm">
             <div className="h-[300px] w-full max-w-[900px] rounded-xl border border-slate-200 bg-white shadow-2xl sm:h-[400px]">
                {/* Mock UI: Add your screenshot or image here */}
                <div className="flex items-center gap-2 border-b border-slate-100 px-4 py-3">
                   <div className="flex gap-1.5">
                      <div className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                      <div className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                      <div className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                   </div>
                   <div className="h-4 w-40 rounded-md bg-slate-50" />
                </div>
                <div className="p-8 text-left space-y-4">
                   <div className="h-4 w-3/4 rounded bg-slate-100" />
                   <div className="h-4 w-1/2 rounded bg-slate-100" />
                   <div className="grid grid-cols-3 gap-4 mt-8">
                      <div className="h-24 rounded-lg bg-indigo-50/50" />
                      <div className="h-24 rounded-lg bg-slate-50" />
                      <div className="h-24 rounded-lg bg-slate-50" />
                   </div>
                </div>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}