import React from 'react';
import { MapPin, Phone, Mail, Instagram, MessageCircle, Clock, Star } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Beranda', href: '#home' },
    { label: 'Paket Tour', href: '#packages' },
    { label: 'Galeri', href: '#gallery' },
    { label: 'Testimoni', href: '#testimonials' },
    { label: 'Tentang Kami', href: '#about' },
    { label: 'FAQ', href: '#faq' }
  ];

  const tourPackages = [
    { label: 'Jeep Merapi Adventure', price: 'Rp 350.000' },
    { label: 'Rafting Sungai Elo', price: 'Rp 275.000' },
    { label: 'Combo Jeep + Rafting', price: 'Rp 575.000' }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-r from-green-600 to-blue-600 rounded-lg flex items-center justify-center">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-xl">Magelang Adventure</h3>
                <p className="text-sm text-gray-400">Your Adventure Partner</p>
              </div>
            </div>
            
            <p className="text-gray-300 mb-6 leading-relaxed">
              Penyedia layanan wisata adventure #1 di Magelang. Spesialis Jeep Merapi dan Rafting Sungai Elo dengan pengalaman 8+ tahun.
            </p>

            {/* Social Media */}
            <div className="flex space-x-4">
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-green-600 hover:bg-green-700 rounded-full flex items-center justify-center transition-colors duration-200"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com/magelangadventure"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-pink-600 hover:bg-pink-700 rounded-full flex items-center justify-center transition-colors duration-200"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-green-400 transition-colors duration-200 flex items-center group"
                  >
                    <span className="group-hover:translate-x-1 transition-transform duration-200">
                      {link.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Tour Packages */}
          <div>
            <h4 className="text-lg font-bold mb-6">Paket Populer</h4>
            <ul className="space-y-3">
              {tourPackages.map((pkg, index) => (
                <li key={index} className="flex justify-between items-start">
                  <div>
                    <div className="text-gray-300 text-sm">{pkg.label}</div>
                    <div className="text-green-400 font-semibold">{pkg.price}</div>
                  </div>
                </li>
              ))}
            </ul>
            <button
              onClick={() => {
                const message = "Halo! Saya ingin info lengkap tentang semua paket tour yang tersedia.";
                const whatsappUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`;
                window.open(whatsappUrl, '_blank');
              }}
              className="mt-4 text-green-400 hover:text-green-300 text-sm font-medium flex items-center group"
            >
              <span className="group-hover:translate-x-1 transition-transform duration-200">
                Lihat Semua Paket →
              </span>
            </button>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6">Kontak Kami</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-gray-300 text-sm">
                    Jl. Veteran No. 123<br />
                    Magelang Utara, Kota Magelang<br />
                    Jawa Tengah 56116
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-green-400 flex-shrink-0" />
                <div>
                  <a href="tel:+6281234567890" className="text-gray-300 hover:text-green-400 transition-colors">
                    +62 812-3456-7890
                  </a>
                  <p className="text-xs text-gray-500">WhatsApp 24/7</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-green-400 flex-shrink-0" />
                <div>
                  <a href="mailto:info@magelangadventure.com" className="text-gray-300 hover:text-green-400 transition-colors">
                    info@magelangadventure.com
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-green-400 flex-shrink-0 mt-1" />
                <div className="text-sm text-gray-300">
                  <p>Senin - Jumat: 08:00 - 17:00</p>
                  <p>Weekend: 07:00 - 18:00</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © {currentYear} Magelang Adventure. All rights reserved.
            </div>
            
            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="text-gray-400">4.9/5 Rating</span>
              </div>
              <div className="text-gray-400">5000+ Happy Customers</div>
              <div className="text-gray-400">8+ Years Experience</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;