'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-900 text-white min-h-[90vh] flex items-center pt-20 pb-32">
      {/* Background pattern */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-brand-900" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-800/40 via-brand-900 to-brand-900" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center justify-center space-x-2 mb-8"
          >
            <div className="flex items-center space-x-2 bg-brand-800/50 backdrop-blur-sm border border-brand-700 rounded-full px-4 py-1.5 text-xs font-medium text-brand-100">
              <span>Recognized by DPIIT & iStart</span>
              <span className="w-1 h-1 rounded-full bg-brand-500 mx-1" />
              <a 
                href="https://brcstar.in" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Part of BRC STAR Group
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 text-white font-display">
              Your Digital Partner for{' '}
              <span className="text-accent-400 block mt-2">Scalable Business Solutions</span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <p className="mt-6 text-lg sm:text-xl md:text-2xl text-brand-100 max-w-3xl mx-auto font-light leading-relaxed">
              BRC STAR delivers enterprise-grade web development, mobile applications, AI-powered platforms and digital growth solutions as part of the BRC STAR Group ecosystem.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/contact" className="w-full sm:w-auto">
              <Button variant="accent" size="lg" className="w-full sm:w-auto text-base h-14 px-8">
                Start Your Project
              </Button>
            </Link>
            <Link href="/services" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full sm:w-auto text-base h-14 px-8 border-white/20 text-white hover:bg-white/10">
                Explore Services
              </Button>
            </Link>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
