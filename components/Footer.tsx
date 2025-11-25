import Link from 'next/link';
import { Dumbbell, Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  const quickLinks = [
    { name: 'Classes', href: '#services' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' }
  ];

  const services = [
    { name: 'Personal Training', href: '#services' },
    { name: 'Group Classes', href: '#services' },
    { name: 'Nutrition Coaching', href: '#services' },
    { name: 'Online Training', href: '#services' }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Youtube, href: '#', label: 'Youtube' }
  ];

  const contactInfo = [
    { icon: Phone, text: '(555) 123-4567' },
    { icon: Mail, text: 'info@fitforcegym.com' },
    { icon: MapPin, text: '123 Power Street, Fitness City, FC 12345' }
  ];

  return (
    <footer className="bg-slate-950 text-white relative overflow-hidden">
      {/* Decorative gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-600/10 via-transparent to-slate-900/50 pointer-events-none"></div>
      
      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Main Footer Content */}
        <div className="py-16 md:py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 group mb-6">
              <div className="bg-gradient-to-br from-orange-600 to-orange-700 p-2.5 rounded-xl shadow-lg group-hover:shadow-orange-600/50 transition-all duration-300">
                <Dumbbell className="w-7 h-7 text-white" />
              </div>
              <span className="text-2xl font-bold tracking-tight" style={{ fontFamily: 'Oswald, sans-serif' }}>
                FitForce Gym
              </span>
            </Link>
            <p className="text-slate-400 leading-relaxed mb-6" style={{ fontFamily: 'Roboto, sans-serif' }}>
              Transform your body, elevate your mind, and unleash your inner strength. Where champions are made.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="bg-slate-900 p-3 rounded-lg hover:bg-orange-600 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-orange-600/30"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold tracking-tight mb-6 text-white" style={{ fontFamily: 'Oswald, sans-serif' }}>
              Quick Links
            </h3>
            <ul className="space-y-4">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-orange-600 transition-colors duration-300 flex items-center gap-2 group"
                    style={{ fontFamily: 'Roboto, sans-serif' }}
                  >
                    <span className="w-0 h-0.5 bg-orange-600 group-hover:w-6 transition-all duration-300"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold tracking-tight mb-6 text-white" style={{ fontFamily: 'Oswald, sans-serif' }}>
              Our Services
            </h3>
            <ul className="space-y-4">
              {services.map((service, index) => (
                <li key={index}>
                  <Link
                    href={service.href}
                    className="text-slate-400 hover:text-orange-600 transition-colors duration-300 flex items-center gap-2 group"
                    style={{ fontFamily: 'Roboto, sans-serif' }}
                  >
                    <span className="w-0 h-0.5 bg-orange-600 group-hover:w-6 transition-all duration-300"></span>
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold tracking-tight mb-6 text-white" style={{ fontFamily: 'Oswald, sans-serif' }}>
              Get In Touch
            </h3>
            <ul className="space-y-5">
              {contactInfo.map((item, index) => (
                <li key={index} className="flex items-start gap-3 group">
                  <div className="bg-slate-900 p-2.5 rounded-lg group-hover:bg-orange-600 transition-all duration-300 mt-0.5">
                    <item.icon className="w-4 h-4 text-orange-600 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <span className="text-slate-400 leading-relaxed" style={{ fontFamily: 'Roboto, sans-serif' }}>
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800"></div>

        {/* Bottom Bar */}
        <div className="py-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm" style={{ fontFamily: 'Roboto, sans-serif' }}>
            © {new Date().getFullYear()} FitForce Gym. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="#"
              className="text-slate-500 hover:text-orange-600 text-sm transition-colors duration-300"
              style={{ fontFamily: 'Roboto, sans-serif' }}
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="text-slate-500 hover:text-orange-600 text-sm transition-colors duration-300"
              style={{ fontFamily: 'Roboto, sans-serif' }}
            >
              Terms of Service
            </Link>
            <Link
              href="#"
              className="text-slate-500 hover:text-orange-600 text-sm transition-colors duration-300"
              style={{ fontFamily: 'Roboto, sans-serif' }}
            >
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>

      {/* Decorative Bottom Accent */}
      <div className="h-1 bg-gradient-to-r from-orange-600 via-orange-500 to-orange-600"></div>
    </footer>
  );
}
