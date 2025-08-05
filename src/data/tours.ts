import { TourPackage, Testimonial, FAQ, GalleryImage } from '../types';

export const tourPackages: TourPackage[] = [
  {
    id: 'jeep-merapi',
    name: 'Jeep Merapi Adventure',
    duration: '6-8 Jam',
    price: 'Rp 350.000',
    originalPrice: 'Rp 450.000',
    location: 'Gunung Merapi',
    features: [
      'Transport Jeep 4WD',
      'Driver berpengalaman',
      'BBQ & Snack',
      'Dokumentasi foto',
      'Asuransi perjalanan'
    ],
    image: 'https://images.pexels.com/photos/1114690/pexels-photo-1114690.jpeg?auto=compress&cs=tinysrgb&w=800',
    popular: true
  },
  {
    id: 'rafting-elo',
    name: 'Rafting Sungai Elo',
    duration: '3-4 Jam',
    price: 'Rp 275.000',
    location: 'Sungai Elo',
    features: [
      'Peralatan lengkap',
      'Guide profesional',
      'Makan siang',
      'Transport antar-jemput',
      'Asuransi keselamatan'
    ],
    image: 'https://images.pexels.com/photos/163490/iceland-river-kirkjufell-nature-163490.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 'combo-package',
    name: 'Combo Jeep + Rafting',
    duration: '10-12 Jam',
    price: 'Rp 575.000',
    originalPrice: 'Rp 625.000',
    location: 'Merapi & Sungai Elo',
    features: [
      'Paket lengkap 2 aktivitas',
      'Jeep Merapi + Rafting Elo',
      'Makan siang & snack',
      'Dokumentasi profesional',
      'Transport full day'
    ],
    image: 'https://images.pexels.com/photos/1271619/pexels-photo-1271619.jpeg?auto=compress&cs=tinysrgb&w=800',
    popular: true
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Andi Prasetyo',
    rating: 5,
    comment: 'Pengalaman luar biasa! Guide sangat profesional dan ramah. Jeep Merapi-nya seru banget, pemandangannya wow!',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
    location: 'Jakarta'
  },
  {
    id: 'test-2',
    name: 'Sari Wulandari',
    rating: 5,
    comment: 'Rafting di Sungai Elo benar-benar menantang! Tim safety sangat baik, bikin kami merasa aman sepanjang perjalanan.',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
    location: 'Bandung'
  },
  {
    id: 'test-3',
    name: 'Budi Santoso',
    rating: 5,
    comment: 'Combo package worth it banget! Dapat 2 aktivitas seru dalam sehari. Recommended buat yang suka adventure!',
    image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150',
    location: 'Yogyakarta'
  }
];

export const faqs: FAQ[] = [
  {
    id: 'faq-1',
    question: 'Apakah aman untuk anak-anak?',
    answer: 'Ya, aktivitas kami aman untuk anak-anak di atas 8 tahun dengan pengawasan orang tua. Kami menyediakan peralatan keselamatan khusus anak dan guide berpengalaman.'
  },
  {
    id: 'faq-2',
    question: 'Kapan waktu terbaik untuk rafting?',
    answer: 'Musim terbaik untuk rafting adalah April-Oktober ketika curah hujan tidak terlalu tinggi. Namun, kami beroperasi sepanjang tahun dengan menyesuaikan kondisi cuaca.'
  },
  {
    id: 'faq-3',
    question: 'Apa yang harus dibawa?',
    answer: 'Bawa pakaian ganti, sandal gunung, sunscreen, topi, dan kamera waterproof. Kami sudah menyediakan semua peralatan safety dan makanan.'
  },
  {
    id: 'faq-4',
    question: 'Bagaimana sistem pembayaran?',
    answer: 'Kami menerima pembayaran tunai, transfer bank, e-wallet (OVO, DANA, GoPay), dan kartu kredit. DP minimal 30% untuk booking.'
  },
  {
    id: 'faq-5',
    question: 'Apakah ada jaminan refund?',
    answer: 'Ya, kami memberikan refund 100% jika tour dibatalkan karena cuaca buruk atau kondisi darurat dari pihak kami.'
  }
];

export const galleryImages: GalleryImage[] = [
  {
    id: 'gal-1',
    src: 'https://images.pexels.com/photos/1114690/pexels-photo-1114690.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Jeep adventure di Merapi',
    category: 'jeep'
  },
  {
    id: 'gal-2',
    src: 'https://images.pexels.com/photos/163490/iceland-river-kirkjufell-nature-163490.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Rafting Sungai Elo',
    category: 'rafting'
  },
  {
    id: 'gal-3',
    src: 'https://images.pexels.com/photos/1271619/pexels-photo-1271619.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Group adventure combo',
    category: 'combo'
  },
  {
    id: 'gal-4',
    src: 'https://images.pexels.com/photos/2387793/pexels-photo-2387793.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Offroad adventure',
    category: 'jeep'
  },
  {
    id: 'gal-5',
    src: 'https://images.pexels.com/photos/1365425/pexels-photo-1365425.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'River rafting action',
    category: 'rafting'
  },
  {
    id: 'gal-6',
    src: 'https://images.pexels.com/photos/1402787/pexels-photo-1402787.jpeg?auto=compress&cs=tinysrgb&w=600',
    alt: 'Team building adventure',
    category: 'combo'
  }
];