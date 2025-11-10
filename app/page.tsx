'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <h1 className="text-5xl md:text-7xl font-bold mb-4">LUXE</h1>
        <p className="text-xl md:text-2xl mb-8">Experience unparalleled luxury</p>
        <a href="/products" className="bg-gold text-black px-8 py-3 rounded-full text-lg font-semibold hover:bg-white hover:text-black transition duration-300">
          Explore Our Collection
        </a>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 px-4 md:px-0"
      >
        <Image src="https://images.unsplash.com/photo-1523170335258-f5ed11844a49?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1180&q=80" alt="Luxury Watch" width={400} height={300} className="rounded-lg shadow-lg w-full h-auto" />
        <Image src="https://images.unsplash.com/photo-1594035910387-fea47794261f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1180&q=80" alt="Luxury Perfume" width={400} height={300} className="rounded-lg shadow-lg w-full h-auto" />
        <Image src="https://images.unsplash.com/photo-1549439602-43ebca2327af?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1180&q=80" alt="Luxury Handbag" width={400} height={300} className="rounded-lg shadow-lg w-full h-auto" />
      </motion.div>
    </div>
  )
}

