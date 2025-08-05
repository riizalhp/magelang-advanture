import React from 'react';
import { ArrowRight, Phone, MessageCircle, Calendar } from 'lucide-react';

const CTA: React.FC = () => {
  const handleBooking = () => {
    const message = "Halo! Saya siap untuk memulai petualangan dengan Magelang Adventure. Bisa info paket yang tersedia?";
    const whatsappUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleConsultation = () => {
    const message = "Halo! Saya ingin konsultasi tentang paket tour yang cocok untuk saya.";
    const whatsappUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="py-20 bg-gradient-to-br from-green-600 via-blue-600 to-purple-600 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main CTA Content */}
          <div className="mb-12">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Siap untuk
              <span className="block text-yellow-300">Petualanganmu?</span>
            </h2>
            
            <p className="text-xl md:text-2xl text-gray-100 mb-8 max-w-2xl mx-auto leading-relaxed">
              Jangan tunda lagi! Bergabunglah dengan ribuan petualang yang telah merasakan serunya adventure di Magelang bersama kami.
            </p>

            {/* Urgency Elements */}
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 mb-8 max-w-2xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-white">
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-300 mb-1">PROMO</div>
                  <div className="text-sm">Diskon hingga 25%</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-300 mb-1">LIMITED</div>
                  <div className="text-sm">Slot terbatas/hari</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-300 mb-1">BOOKING</div>
                  <div className="text-sm">Mudah via WhatsApp</div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
            <button
              onClick={handleBooking}
              className="group bg-white hover:bg-gray-50 text-green-600 px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center space-x-2 transform hover:scale-105 transition-all duration-200 shadow-2xl"
            >
              <Calendar className="w-6 h-6" />
              <span>Pesan Sekarang</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button
              onClick={handleConsultation}
              className="group bg-transparent border-2 border-white hover:bg-white/10 text-white px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center space-x-2 transform hover:scale-105 transition-all duration-200"
            >
              <MessageCircle className="w-6 h-6" />
              <span>Konsultasi Gratis</span>
            </button>
          </div>

          {/* Contact Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-green-500 hover:bg-green-600 text-white p-6 rounded-2xl flex items-center space-x-4 transform hover:scale-105 transition-all duration-200"
            >
              <MessageCircle className="w-8 h-8 flex-shrink-0" />
              <div className="text-left">
                <div className="font-bold text-lg">WhatsApp 24/7</div>
                <div className="text-green-100">+62 812-3456-7890</div>
              </div>
              <ArrowRight className="w-5 h-5 ml-auto group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="tel:+6281234567890"
              className="group bg-blue-500 hover:bg-blue-600 text-white p-6 rounded-2xl flex items-center space-x-4 transform hover:scale-105 transition-all duration-200"
            >
              <Phone className="w-8 h-8 flex-shrink-0" />
              <div className="text-left">
                <div className="font-bold text-lg">Telepon Langsung</div>
                <div className="text-blue-100">Jam kerja 08:00-17:00</div>
              </div>
              <ArrowRight className="w-5 h-5 ml-auto group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Guarantee */}
          <div className="mt-12 text-center">
            <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm rounded-full px-6 py-3">
              <div className="w-6 h-6 bg-green-400 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">✓</span>
              </div>
              <span className="text-white font-medium">100% Money Back Guarantee jika dibatalkan karena cuaca</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;