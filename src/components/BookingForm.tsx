import React, { useState } from 'react';
import { Calendar, Users, Package, User, Phone, Send } from 'lucide-react';
import { tourPackages } from '../data/tours';

const BookingForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    whatsapp: '',
    groupSize: '2',
    date: '',
    packageId: '',
    specialRequests: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const selectedPackage = tourPackages.find(pkg => pkg.id === formData.packageId);
    const packageName = selectedPackage ? selectedPackage.name : 'Paket belum dipilih';
    
    const message = `
🎯 BOOKING ADVENTURE TOUR

👤 Nama: ${formData.name}
📱 WhatsApp: ${formData.whatsapp}
👥 Jumlah Peserta: ${formData.groupSize} orang
📅 Tanggal: ${formData.date}
📦 Paket: ${packageName}

${formData.specialRequests ? `📝 Permintaan Khusus: ${formData.specialRequests}` : ''}

Mohon konfirmasi ketersediaan dan detail pembayaran. Terima kasih!
    `.trim();

    const whatsappUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="booking" className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Booking <span className="text-green-600">Sekarang</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Isi form di bawah untuk booking adventure tour Anda. Tim kami akan segera merespons via WhatsApp.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="grid lg:grid-cols-2">
              {/* Form Side */}
              <div className="p-8 lg:p-12">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                      Nama Lengkap *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                        placeholder="Masukkan nama lengkap Anda"
                      />
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div>
                    <label htmlFor="whatsapp" className="block text-sm font-semibold text-gray-700 mb-2">
                      Nomor WhatsApp *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="tel"
                        id="whatsapp"
                        name="whatsapp"
                        required
                        value={formData.whatsapp}
                        onChange={handleInputChange}
                        className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                        placeholder="Contoh: +6281234567890"
                      />
                    </div>
                  </div>

                  {/* Group Size & Date */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="groupSize" className="block text-sm font-semibold text-gray-700 mb-2">
                        Jumlah Peserta *
                      </label>
                      <div className="relative">
                        <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <select
                          id="groupSize"
                          name="groupSize"
                          required
                          value={formData.groupSize}
                          onChange={handleInputChange}
                          className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 appearance-none bg-white"
                        >
                          {[1,2,3,4,5,6,7,8,9,10].map(num => (
                            <option key={num} value={num}>{num} orang</option>
                          ))}
                          <option value="10+">Lebih dari 10 orang</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="date" className="block text-sm font-semibold text-gray-700 mb-2">
                        Tanggal Tour *
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="date"
                          id="date"
                          name="date"
                          required
                          value={formData.date}
                          onChange={handleInputChange}
                          min={new Date().toISOString().split('T')[0]}
                          className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Package Selection */}
                  <div>
                    <label htmlFor="packageId" className="block text-sm font-semibold text-gray-700 mb-2">
                      Pilih Paket Tour *
                    </label>
                    <div className="relative">
                      <Package className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <select
                        id="packageId"
                        name="packageId"
                        required
                        value={formData.packageId}
                        onChange={handleInputChange}
                        className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 appearance-none bg-white"
                      >
                        <option value="">Pilih paket tour...</option>
                        {tourPackages.map(pkg => (
                          <option key={pkg.id} value={pkg.id}>
                            {pkg.name} - {pkg.price}/orang
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Special Requests */}
                  <div>
                    <label htmlFor="specialRequests" className="block text-sm font-semibold text-gray-700 mb-2">
                      Permintaan Khusus (Opsional)
                    </label>
                    <textarea
                      id="specialRequests"
                      name="specialRequests"
                      value={formData.specialRequests}
                      onChange={handleInputChange}
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 resize-none"
                      placeholder="Contoh: Dietary requirements, pickup location, dll..."
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white px-8 py-4 rounded-xl font-bold text-lg flex items-center justify-center space-x-2 transform hover:scale-105 transition-all duration-200 shadow-lg"
                  >
                    <Send className="w-5 h-5" />
                    <span>Kirim ke WhatsApp</span>
                  </button>
                </form>
              </div>

              {/* Info Side */}
              <div className="bg-gradient-to-br from-green-600 to-blue-600 p-8 lg:p-12 text-white">
                <h3 className="text-2xl font-bold mb-6">Kenapa Booking dengan Kami?</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-sm font-bold">1</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Proses Cepat</h4>
                      <p className="text-sm opacity-90">Respon dalam 5 menit via WhatsApp</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-sm font-bold">2</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Pembayaran Mudah</h4>
                      <p className="text-sm opacity-90">DP 30%, sisanya H-1 atau saat tour</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-sm font-bold">3</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Fleksibel</h4>
                      <p className="text-sm opacity-90">Ubah tanggal gratis jika H-3 sebelum tour</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-sm font-bold">4</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Jaminan Keamanan</h4>
                      <p className="text-sm opacity-90">Asuransi tour & peralatan standar internasional</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 p-4 bg-white/10 rounded-xl">
                  <h4 className="font-semibold mb-2">💡 Tips Booking:</h4>
                  <ul className="text-sm space-y-1 opacity-90">
                    <li>• Booking minimal H-1 untuk ketersediaan</li>
                    <li>• Weekend & holiday book H-3 untuk slot terbaik</li>
                    <li>• Group 10+ dapat harga spesial</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;