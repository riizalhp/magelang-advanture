import React from 'react';
import { Shield, Award, Users, Heart, CheckCircle, Star } from 'lucide-react';

const About: React.FC = () => {
  const values = [
    {
      icon: Shield,
      title: 'Keselamatan Utama',
      description: 'Standar keselamatan internasional dengan peralatan berkualitas tinggi dan guide bersertifikat.'
    },
    {
      icon: Award,
      title: 'Berpengalaman',
      description: '8+ tahun melayani petualangan dengan track record yang terpercaya dan profesional.'
    },
    {
      icon: Users,
      title: 'Tim Profesional',
      description: 'Guide lokal berpengalaman yang menguasai medan dan memberikan pengalaman terbaik.'
    },
    {
      icon: Heart,
      title: 'Pelayanan Terbaik',
      description: 'Komitmen untuk memberikan pelayanan terbaik dari booking hingga selesai tour.'
    }
  ];

  const achievements = [
    { label: 'Customer Puas', value: '5000+', color: 'text-green-600' },
    { label: 'Rating Google', value: '4.9/5', color: 'text-blue-600' },
    { label: 'Tahun Beroperasi', value: '8+', color: 'text-orange-500' },
    { label: 'Guide Profesional', value: '25+', color: 'text-purple-600' }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
          {/* Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Tentang <span className="text-green-600">Magelang Adventure</span>
            </h2>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Kami adalah penyedia layanan wisata adventure terpercaya di Magelang yang berdedikasi memberikan pengalaman petualangan tak terlupakan. Dengan pengalaman lebih dari 8 tahun, kami telah melayani ribuan petualang dari seluruh Indonesia dan mancanegara.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Keunggulan Kami</h4>
                  <p className="text-gray-600">Guide lokal berpengalaman yang menguasai medan Merapi dan Sungai Elo dengan standar keselamatan internasional.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Komitmen Kualitas</h4>
                  <p className="text-gray-600">Menggunakan peralatan berkualitas tinggi dan kendaraan terawat untuk menjamin kenyamanan dan keselamatan.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Layanan 24/7</h4>
                  <p className="text-gray-600">Tim customer service siap membantu Anda kapan saja untuk booking dan konsultasi tour.</p>
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div className="grid grid-cols-2 gap-6">
              {achievements.map((achievement, index) => (
                <div key={index} className="text-center">
                  <div className={`text-3xl font-bold ${achievement.color} mb-1`}>
                    {achievement.value}
                  </div>
                  <div className="text-sm text-gray-600">{achievement.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/2387793/pexels-photo-2387793.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Our team in action"
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              
              {/* Overlay Content */}
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="flex items-center space-x-2 mb-2">
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <span className="font-semibold">Trusted by 5000+ Adventurers</span>
                </div>
                <p className="text-sm opacity-90">Professional team dengan standar keselamatan tinggi</p>
              </div>
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-8 -right-8 bg-white rounded-xl p-6 shadow-xl border border-gray-100">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600 mb-1">100%</div>
                <div className="text-sm text-gray-600 font-medium">Safety Record</div>
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-800 mb-4">Mengapa Memilih Kami?</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Komitmen kami untuk memberikan pengalaman adventure terbaik dengan standar keselamatan dan pelayanan yang tinggi.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <div
                key={index}
                className="text-center group hover:bg-gradient-to-br hover:from-green-50 hover:to-blue-50 p-6 rounded-xl transition-all duration-300"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-green-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-bold text-gray-800 mb-3">{value.title}</h4>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;