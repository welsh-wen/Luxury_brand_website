'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function About() {
  return (
    <div className="container mx-auto px-4 py-16">
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-4xl font-bold mb-8 text-center"
      >
        About LUXE
      </motion.h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Image src="https://images.unsplash.com/photo-1600607686527-6fb886090705?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80" alt="Luxury Showroom" width={600} height={400} className="rounded-lg shadow-lg w-full h-auto" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h2 className="text-2xl font-semibold mb-4">Our Story</h2>
          <p className="mb-4">
            LUXE was founded with a passion for delivering unparalleled luxury experiences. Our journey began with a vision to curate the finest products from around the world and present them to discerning clientele who appreciate the art of craftsmanship and the allure of exclusivity.
          </p>
          <p className="mb-4">
            With years of expertise in the luxury market, we have established ourselves as a beacon of sophistication and style. Our commitment to quality, attention to detail, and dedication to customer satisfaction sets us apart in the world of high-end retail.
          </p>
          <p>
            At LUXE, we believe that luxury is not just about owning beautiful things, but about embracing a lifestyle of elegance and refinement. We invite you to explore our collection and experience the epitome of luxury.
          </p>
        </motion.div>
      </div>
    </div>
  )
}

