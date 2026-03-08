import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative h-[calc(100vh-3.5rem)] w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax/Scale effect */}
      <motion.div
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        className="absolute inset-0 z-0"
      >
        <img
          src="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=2070&auto=format&fit=crop"
          alt="Elegant Spa Portrait"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        {/* Gradient Overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black/80" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
          className="flex flex-col items-center"
        >
          <h1 className="text-white font-serif text-6xl md:text-8xl lg:text-9xl tracking-[0.2em] font-light mb-4 flex items-start">
            LUMINA
            <span className="text-2xl md:text-4xl lg:text-5xl tracking-normal ml-2 mt-2 md:mt-4">MD<sup className="text-sm md:text-lg">&reg;</sup></span>
          </h1>
          
          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 1.2, ease: 'easeInOut' }}
            className="w-3/4 md:w-full h-[1px] bg-white/60 mb-6 origin-center"
          />
          
          <p className="text-white/90 text-xs md:text-sm tracking-[0.3em] uppercase font-light">
            World-Renowned Medical Spa in Beverly Hills
          </p>
        </motion.div>
      </div>
    </section>
  );
}
