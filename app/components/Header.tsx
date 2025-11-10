'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <motion.header 
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed w-full z-50 bg-black bg-opacity-50 backdrop-blur-md"
    >
      <nav className="container mx-auto px-6 py-3 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold">LUXE</Link>
        <div className="hidden md:flex space-x-4">
          <Link href="/" className="hover:text-gold transition">Home</Link>
          <Link href="/products" className="hover:text-gold transition">Products</Link>
          <Link href="/about" className="hover:text-gold transition">About</Link>
          <Link href="/contact" className="hover:text-gold transition">Contact</Link>
        </div>
        <button 
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden bg-black bg-opacity-95 backdrop-blur-md"
        >
          <div className="container mx-auto px-6 py-4 flex flex-col space-y-4">
            <Link href="/" className="hover:text-gold transition" onClick={() => setIsMenuOpen(false)}>Home</Link>
            <Link href="/products" className="hover:text-gold transition" onClick={() => setIsMenuOpen(false)}>Products</Link>
            <Link href="/about" className="hover:text-gold transition" onClick={() => setIsMenuOpen(false)}>About</Link>
            <Link href="/contact" className="hover:text-gold transition" onClick={() => setIsMenuOpen(false)}>Contact</Link>
          </div>
        </motion.div>
      )}
    </motion.header>
  )
}

export default Header

