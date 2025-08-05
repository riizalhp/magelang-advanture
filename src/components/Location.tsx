import React from 'react';
import { MapPin, Clock, Phone, Navigation } from 'lucide-react';

const Location: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Lokasi & <span className="text-blue-600">Meeting Point</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Informasi lengkap lokasi base camp dan titik kumpul untuk memulai petualangan Anda di Magelang.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* Map */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="h-96">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15823.234567890!2d110.217!3d-7.479!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a7a3b3b3b3b3b%3A0x3b3b3b3b3b3b3b3b!2sMagelang%2C%20Central%20Java%2C%20Indonesia!5e0!3m2!1sen!2sid!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Magelang Adventure Location"
                ></iframe>
              </div>
            </div>
          </div>

          {/* Location Info */}
          <div className="space-y-8">
            {/* Base Camp Info */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Base Camp Magelang Adventure</h3>
                  <p className="text-gray-600 mb-4">
                    Jl. Veteran No. 123, Magelang Utara<br />
                    Kota Magelang, Jawa Tengah 56116
                  </p>
                  <button
                    onClick={() => window.open('https://maps.google.com/?q=Magelang,Central+Java,Indonesia', '_blank')}
                    className="flex items-center space-x-2 text-green-600 hover:text-green-700 font-medium"
                  >
                    <Navigation className="w-4 h-4" />
                    <span>Buka di Google Maps</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Operating Hours */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Jam Operasional</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Senin - Jumat</span>
                      <span className="font-medium text-gray-800">08:00 - 17:00 WIB</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Sabtu - Minggu</span>
                      <span className="font-medium text-gray-800">07:00 - 18:00 WIB</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Hari Libur</span>
                      <span className="font-medium text-gray-800">07:00 - 18:00 WIB</span>
                    </div>
                  </div>
                  <p className="text-sm text-green-600 mt-3 font-medium">
                    * Booking 24/7 via WhatsApp
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Kontak Darurat</h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-600">WhatsApp (24/7)</p>
                      <p className="font-semibold text-gray-800">+62 812-3456-7890</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Telepon Kantor</p>
                      <p className="font-semibold text-gray-800">(0293) 123-456</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Email</p>
                      <p className="font-semibold text-gray-800">info@magelangadventure.com</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => {
                  const message = "Halo! Saya ingin bertanya tentang lokasi meeting point untuk tour.";
                  const whatsappUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`;
                  window.open(whatsappUrl, '_blank');
                }}
                className="flex-1 bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white px-6 py-3 rounded-full font-semibold text-center transform hover:scale-105 transition-all duration-200"
              >
                Tanya Lokasi
              </button>
              <button
                onClick={() => window.open('tel:+6281234567890')}
                className="flex-1 bg-white border-2 border-green-600 text-green-600 hover:bg-green-50 px-6 py-3 rounded-full font-semibold text-center transform hover:scale-105 transition-all duration-200"
              >
                Telepon Sekarang
              </button>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-16 bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-8 max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">Informasi Penting</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">Meeting Point Jeep Merapi:</h4>
              <p className="text-gray-600 mb-4">
                Base camp kami di Jl. Veteran atau bisa langsung ke pos Jeep di Kaliurang (koordinasi via WhatsApp).
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">Meeting Point Rafting:</h4>
              <p className="text-gray-600 mb-4">
                Start point rafting di Desa Blongkeng, Sungai Elo. Transport dari base camp tersedia.
              </p>
            </div>
          </div>
          <div className="text-center mt-6">
            <p className="text-sm text-gray-600">
              <strong>Tips:</strong> Kami menyediakan layanan jemput dari hotel/penginapan di area Magelang dan Yogyakarta (berbayar tambahan).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;