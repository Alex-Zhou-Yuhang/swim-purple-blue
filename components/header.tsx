"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Menu, ShoppingCart, User, X, Facebook, Linkedin, Instagram } from 'lucide-react'

export default function Header() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)

  const navigation = [
    { name: "About Us", href: "/about", active: true },
    { name: "Locations", href: "/locations" },
    { name: "Lessons", href: "/lessons" },
    { name: "Club Squads", href: "/squads" },
    { name: "Swim Meets", href: "/meets" },
    { name: "News", href: "/news" },
    { name: "Shop", href: "/shop" },
    { name: "Contact Us", href: "/contact" },
  ]

  return (
    <>
      <header className="bg-white shadow-sm border-b relative z-40">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3 pr-4">
              <Image 
                src="/images/fastlane-logo.png" 
                alt="Fast Lane Swimming" 
                width={160} 
                height={60}
                className="h-14 w-auto"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`text-sm font-medium transition-colors hover:text-blue-600 ${
                    item.active ? "text-blue-600" : "text-gray-700"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Right side actions */}
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="hidden lg:flex">
                <User className="w-4 h-4 mr-2" />
                Login
              </Button>
              <Button variant="ghost" size="sm">
                <ShoppingCart className="w-4 h-4" />
              </Button>

              {/* Mobile menu button */}
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setIsDrawerOpen(true)}
              >
                <Menu className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Drawer Overlay */}
      {isDrawerOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-50"
          onClick={() => setIsDrawerOpen(false)}
        />
      )}

      {/* Navigation Drawer */}
      <div className={`fixed top-0 right-0 h-full w-80 bg-gradient-to-b from-cyan-400 to-blue-500 transform transition-transform duration-300 ease-in-out z-50 ${
        isDrawerOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex flex-col h-full">
          {/* Header with close button */}
          <div className="flex justify-between items-center p-6 border-b border-white/20">
            <div className="flex items-center space-x-2">
              <ShoppingCart className="w-5 h-5 text-white" />
            </div>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setIsDrawerOpen(false)}
              className="text-white hover:bg-white/20 p-2"
            >
              <X className="w-6 h-6" />
            </Button>
          </div>

          {/* Navigation Items */}
          <nav className="flex-1 px-6 py-1">
            <div className="space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block text-white text-lg font-medium hover:text-blue-100 transition-colors py-0"
                  onClick={() => setIsDrawerOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Link
                href="/login"
                className="block text-white text-lg font-medium hover:text-blue-100 transition-colors py-2 mt-1 pt-1 border-t border-white/20"
                onClick={() => setIsDrawerOpen(false)}
              >
                Login
              </Link>
            </div>
          </nav>

          {/* Social Media Icons */}
          <div className="p-6 border-t border-white/20 mt-auto">
            <div className="flex justify-center space-x-6">
              <Link href="#" className="text-white hover:text-blue-100 transition-colors">
                <Facebook className="w-6 h-6" />
              </Link>
              <Link href="#" className="text-white hover:text-blue-100 transition-colors">
                <Linkedin className="w-6 h-6" />
              </Link>
              <Link href="#" className="text-white hover:text-blue-100 transition-colors">
                <div className="w-6 h-6 bg-white rounded text-blue-500 flex items-center justify-center text-sm font-bold">
                  G+
                </div>
              </Link>
              <Link href="#" className="text-white hover:text-blue-100 transition-colors">
                <Instagram className="w-6 h-6" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
