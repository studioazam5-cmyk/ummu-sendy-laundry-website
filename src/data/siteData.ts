export const SITE_INFO = {
  brandName: 'Ummu Sendy Laundry',
  heroImage: '/assets/images/ummu-sendy-logo.jpg',
  mapImage: '/assets/images/lokasi-map.jpg',
  phoneDisplay: '+62 882-1042-9558',
  whatsappNumber: '6288210429558',
  email: 'setianingsih@gmail.com',
  cityTitle: 'Jakarta timur',
  address:
    'Jl. Kp. Baru I Gg. Jafar No.20, RT.015/RW.9, Klp. Dua Wetan, Kec. Ciracas, Kota Jakarta Timur, Daerah Khusus Ibukota Jakarta 13730',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Ummu+Sendy+laundry+and+dry+cleaning+Jl.+Kp.+Baru+I+Gg.+Jafar+No.20+RT.015%2FRW.9+Klp.+Dua+Wetan+Kec.+Ciracas+Kota+Jakarta+Timur+13730',
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${SITE_INFO.whatsappNumber}`;
  const trimmed = message?.trim();
  if (!trimmed) {
    return `${base}?text=${encodeURIComponent("Assalamu'alaikum, saya ingin laundry di Ummu Sendy Laundry.")}`;
  }
  return `${base}?text=${encodeURIComponent(trimmed)}`;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  detail?: string;
  fit: 'cover' | 'contain';
}

export const SERVICE_GALLERY: GalleryItem[] = [
  {
    id: 'tarif',
    src: '/assets/images/tarif-laundry.jpg',
    alt: 'Tarif Laundry Ummu Sendy Laundry: Setrika Wangi Rp 5.500/Kg, Cuci Lipat 5Rb/Kg, Cuci Setrika 7Rb/Kg',
    caption: 'Tarif Laundry',
    detail: 'Setrika Wangi Rp. 5.500/Kg · Cuci Lipat 5Rb/Kg · Cuci Setrika 7Rb/Kg',
    fit: 'cover',
  },
  {
    id: 'qris',
    src: '/assets/images/qris-ummu-sendy.jpg',
    alt: 'QRIS Pembayaran Ummu Sendy Laundry NMID ID1025438945616',
    caption: 'QRIS Ummu Sendy Laundry',
    detail: 'NMID : ID1025438945616 — Satu QRIS untuk semua',
    fit: 'contain',
  },
  {
    id: 'rak',
    src: '/assets/images/laundry-rak.jpg',
    alt: 'Pakaian hasil laundry yang dilipat rapi dan tersusun di rak',
    caption: 'Lipatan Rapi di Rak',
    fit: 'cover',
  },
  {
    id: 'tumpukan',
    src: '/assets/images/laundry-tumpukan.jpg',
    alt: 'Tumpukan laundry yang sudah dikemas plastik bening dengan rapi',
    caption: 'Kemasan Rapi & Bersih',
    fit: 'cover',
  },
  {
    id: 'karpet',
    src: '/assets/images/laundry-karpet.jpg',
    alt: 'Karpet gulung dan barang besar yang telah dibersihkan dan dibungkus plastik',
    caption: 'Karpet & Laundry Satuan',
    fit: 'cover',
  },
];

export interface Testimonial {
  id: string;
  author: string;
  lines: string[];
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'mutia',
    author: 'Mutia Karolina',
    lines: [
      "Sangaattttttt amat puasssss klo ngelondry d ummu SENDY,lipatan baju rapiiihh buangeettt,owner'a ramah,baik,mlh aku mah pnh d ksh kopi 😅😅 sukes buat ummu SENDY laundry smg sll amanah dan sehat selalu yak 🥰😘😘😘😘😘 ...",
    ],
  },
  {
    id: 'restu',
    author: 'Restu',
    lines: ['Langganannya anak2 santri nih'],
  },
  {
    id: 'rani',
    author: 'Rani Yuniarti',
    lines: [
      'Ma sya allah umsay sewangi ni hasilnya dan rapi sekali...',
      'Pelayanan na ma sya allah..',
      'Sukses selalu ya',
      'Aamiin allahuma aamiin..',
    ],
  },
  {
    id: 'titah',
    author: 'Titah Ummu Hylmi',
    lines: [
      'Maasyaa Allooh..',
      'Sangat membantu, semuanya dikemas dengan hati-hati dan dikirim dalam kondisi sempurna tepat waktu..',
      '',
      'Jazaakillaah khoyr wa barokalloohu fiyk.',
    ],
  },
];

export type LegalModalType = 'privacy' | 'terms' | 'cookies' | null;

export const LEGAL_CONTENT: Record<Exclude<LegalModalType, null>, { title: string; body: string[] }> = {
  privacy: {
    title: 'Privacy Policy',
    body: [
      'Ummu Sendy Laundry menghormati privasi setiap pelanggan dan pengunjung website ini.',
      'Website ini tidak mengumpulkan data pribadi secara otomatis ataupun menyimpan riwayat pesanan di server. Saat Anda menekan tombol "Kirim" atau nomor WhatsApp kami, pesan Anda langsung diteruskan ke aplikasi WhatsApp Anda sendiri.',
      'Informasi kontak yang Anda sampaikan melalui WhatsApp atau email (setianingsih@gmail.com) hanya digunakan untuk keperluan layanan laundry, penjemputan, pengantaran, dan komunikasi pelanggan.',
    ],
  },
  terms: {
    title: 'Terms of Service',
    body: [
      'Dengan menggunakan layanan Ummu Sendy Laundry, pelanggan diharapkan menyampaikan keterangan jenis pakaian atau barang khusus (seperti pakaian berwarna mudah luntur, bahan sensitif, atau barang satuan) saat pemesanan.',
      'Pembayaran dapat dilakukan secara tunai maupun melalui QRIS resmi Ummu Sendy Laundry (NMID: ID1025438945616).',
      'Kami berupaya menjaga amanah, ketepatan waktu, dan kualitas kebersihan sebaik-baiknya. Apabila terdapat kendala pada pesanan, silakan hubungi kami melalui WhatsApp di +62 882-1042-9558.',
    ],
  },
  cookies: {
    title: 'Cookies Settings',
    body: [
      'Website ini tidak menggunakan cookie pelacakan, iklan, ataupun analitik pihak ketiga.',
      'Pengaturan cookie esensial browser hanya berjalan secara standar untuk memuat tampilan website dengan baik dan cepat.',
    ],
  },
};
