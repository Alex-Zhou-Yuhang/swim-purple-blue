import Link from "next/link"
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react'
import Image from "next/image"

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Image 
                src="/images/fastlane-logo.png" 
                alt="Fast Lane Swimming" 
                width={80} 
                height={26}
                className="h-6 w-auto brightness-0 invert"
              />
            </div>
            <p className="text-gray-400 text-sm mb-4">
              Excellence in aquatic education and competitive swimming since 1990.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Facebook className="w-5 h-5" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Instagram className="w-5 h-5" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/lessons" className="text-gray-400 hover:text-white transition-colors">Swimming Lessons</Link></li>
              <li><Link href="/squads" className="text-gray-400 hover:text-white transition-colors">Club Squads</Link></li>
              <li><Link href="/meets" className="text-gray-400 hover:text-white transition-colors">Swim Meets</Link></li>
              <li><Link href="/news" className="text-gray-400 hover:text-white transition-colors">News & Events</Link></li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Programs</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="text-gray-400 hover:text-white transition-colors">Learn to Swim</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-white transition-colors">Adult Programs</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-white transition-colors">Competitive Training</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-white transition-colors">Water Safety</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-white transition-colors">Private Lessons</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-blue-400" />
                <span className="text-gray-400">123 Swimming Lane<br />Surrey Park VIC 3127</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-blue-400" />
                <span className="text-gray-400">(03) 9123 4567</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-blue-400" />
                <span className="text-gray-400">info@surreypark.org.au</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2025 Fast Lane Swimming. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
