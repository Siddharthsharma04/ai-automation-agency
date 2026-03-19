'use client'

import Link from 'next/link'
import { Github, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-white/10 pt-16 pb-8">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Company Info */}
        <div className="flex flex-col gap-4">
          <Link href="/" className="text-2xl font-bold text-white">
            AI<span className="text-blue-500">Auto</span>
          </Link>
          <p className="text-zinc-400 text-sm leading-relaxed">
            Leading the charge in industrial-grade AI automation. We empower enterprises to transcend traditional limitations through intelligent robotics, predictive models, and autonomous agents.
          </p>
          <div className="flex gap-4 mt-2">
            <Link href="#" className="text-zinc-400 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></Link>
            <Link href="#" className="text-zinc-400 hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></Link>
            <Link href="#" className="text-zinc-400 hover:text-white transition-colors"><Github className="w-5 h-5" /></Link>
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-white font-semibold mb-6">Services</h4>
          <ul className="flex flex-col gap-3 text-zinc-400 text-sm">
            <li><Link href="/services" className="hover:text-blue-500 transition-colors">Custom AI Agents</Link></li>
            <li><Link href="/services" className="hover:text-blue-500 transition-colors">Predictive Analytics</Link></li>
            <li><Link href="/services" className="hover:text-blue-500 transition-colors">Enterprise Automation</Link></li>
            <li><Link href="/services" className="hover:text-blue-500 transition-colors">NLP Solutions</Link></li>
          </ul>
        </div>

        {/* Links */}
        <div>
          <h4 className="text-white font-semibold mb-6">Company</h4>
          <ul className="flex flex-col gap-3 text-zinc-400 text-sm">
            <li><Link href="/" className="hover:text-blue-500 transition-colors">Home</Link></li>
            <li><Link href="/contact" className="hover:text-blue-500 transition-colors">Contact Us</Link></li>
            <li><Link href="#" className="hover:text-blue-500 transition-colors">Privacy Policy</Link></li>
            <li><Link href="#" className="hover:text-blue-500 transition-colors">Terms of Service</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-white font-semibold mb-6">Contact</h4>
          <ul className="flex flex-col gap-4 text-zinc-400 text-sm">
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-blue-500" />
              <span>hello@aiauto.agency</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-blue-500" />
              <span>+1 (555) AI-SOLVE</span>
            </li>
            <li className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-blue-500" />
              <span>Silicon Valley, CA, USA</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-16 pt-8 border-t border-white/5 text-center">
        <p className="text-zinc-500 text-xs">
          © {new Date().getFullYear()} AI Auto Automation Agency. Built for the future of business.
        </p>
      </div>
    </footer>
  )
}
