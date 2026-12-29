import { type FormEvent, useRef, useState } from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import {
  buildWhatsAppUrl,
  type LegalModalType,
  SERVICE_GALLERY,
  SITE_INFO,
  TESTIMONIALS,
} from './data/siteData';
import { Navbar } from './components/Navbar';
import { GmailIcon, SafeImage, StarRating, WhatsAppIcon } from './components/BrandIcons';
import { ImageModal } from './components/ImageModal';
import { LegalModal } from './components/LegalModal';

export default function App() {
  const [waMessage, setWaMessage] = useState('');
  const [formNotice, setFormNotice] = useState<{
    type: 'error' | 'sent';
    text: string;
    waUrl?: string;
  } | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);
  const contactInputRef = useRef<HTMLInputElement>(null);

  const handleNavigate = (sectionId: string, focusContactInput = false) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (focusContactInput) {
      window.setTimeout(() => {
        contactInputRef.current?.focus({ preventScroll: true });
      }, 450);
    }
  };

  const handleWhatsAppSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = waMessage.trim();
    if (!trimmed) {
      setFormNotice({
        type: 'error',
        text: 'Silakan ketik pesan terlebih dahulu sebelum menekan Kirim.',
      });
      contactInputRef.current?.focus();
      return;
    }

    const waUrl = buildWhatsAppUrl(trimmed);
    setFormNotice({
      type: 'sent',
      text: 'Membuka WhatsApp dengan pesan Anda…',
      waUrl,
    });

    // Trigger anchor click so it navigates safely without window.open
    const anchor = document.createElement('a');
    anchor.href = waUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const directPhoneWaUrl = buildWhatsAppUrl(
    "Assalamu'alaikum, saya ingin bertanya tentang layanan Ummu Sendy Laundry."
  );

  return (
    <div className="min-h-screen bg-white text-[#191278]">
      <Navbar onNavigate={handleNavigate} />

      <main>
        {/* HERO SECTION */}
        <section
          id="beranda"
          className="bg-white px-5 py-14 sm:px-8 md:py-20 lg:px-12 lg:py-24"
        >
          <div className="mx-auto grid max-w-[1260px] grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-14 lg:gap-20">
            <div className="overflow-hidden rounded-sm shadow-sm">
              <SafeImage
                src={SITE_INFO.heroImage}
                alt="Ummu Sendy Laundry — satuan, kiloan, and dry cleaning"
                fallbackLabel="Ummu Sendy Laundry"
                className="aspect-square w-full object-cover"
              />
            </div>

            <div className="flex flex-col items-start">
              <h1 className="font-display text-[clamp(3rem,6vw,5.25rem)] leading-[1.06] tracking-tight text-[#191278]">
                <span className="block">Ummu</span>
                <span className="block">sendy</span>
                <span className="block">laundry</span>
              </h1>

              <div className="mt-7 max-w-[540px] space-y-4 text-[16px] leading-[1.6] text-[#191278] sm:text-[17px]">
                <p className="font-bold">Assalamu’alaikum warahmatullahi wabarakatuh.</p>
                <p>
                  Selamat datang di Ummu Sendy Laundry,{' '}
                  <strong className="font-bold">
                    sebuah usaha laundry yang mengedepankan nilai-nilai Islam.
                  </strong>
                </p>
                <p>
                  Kami siap melayani kebutuhan laundry Anda,{' '}
                  <strong className="font-bold">
                    Kami hadir dengan semangat pelayanan yang berlandaskan nilai-nilai Islam.
                  </strong>{' '}
                  Dengan menjaga janji dan amanah, kami siap melayani kebutuhan laundry Anda dengan
                  sebaik-baiknya demi memenuhi harapan anda.
                </p>
                <p className="font-bold">Bersih dengan Amanah, Melayani dengan Sepenuh Hati.</p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => handleNavigate('keunggulan')}
                  className="cursor-pointer whitespace-nowrap rounded-full bg-[#191278] px-7 py-3.5 text-[15px] font-semibold text-white transition-all duration-150 hover:bg-[#120c5c] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#191278]"
                >
                  Lihat keunggulan kami
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigate('layanan')}
                  className="cursor-pointer whitespace-nowrap rounded-full border border-[#191278] bg-white px-7 py-3.5 text-[15px] font-semibold text-[#191278] transition-all duration-150 hover:bg-[#F2F1FE] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#191278]"
                >
                  layanan
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* LAYANAN KAMI SECTION */}
        <section
          id="layanan"
          className="bg-[#F2F1FE] px-5 py-16 sm:px-8 md:py-24 lg:px-12"
        >
          <div className="mx-auto max-w-[1260px]">
            <h2 className="font-display text-center text-[clamp(2rem,4vw,3rem)] leading-tight text-[#191278]">
              Layanan kami
            </h2>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Left tall featured poster (Tarif Laundry) */}
              <button
                type="button"
                onClick={() => setActiveImageIndex(0)}
                aria-label="Perbesar poster Tarif Laundry"
                className="group relative overflow-hidden rounded-2xl bg-white shadow-sm transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#191278]"
              >
                <SafeImage
                  src={SERVICE_GALLERY[0].src}
                  alt={SERVICE_GALLERY[0].alt}
                  fallbackLabel={SERVICE_GALLERY[0].caption}
                  className="h-full min-h-[380px] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] md:aspect-[4/5]"
                />
              </button>

              {/* Right 2x2 grid (QRIS + 3 laundry photos) */}
              <div className="grid grid-cols-2 gap-6">
                {SERVICE_GALLERY.slice(1).map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveImageIndex(idx + 1)}
                    aria-label={`Perbesar gambar ${item.caption}`}
                    className="group relative aspect-square overflow-hidden rounded-2xl bg-white shadow-sm transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#191278]"
                  >
                    <SafeImage
                      src={item.src}
                      alt={item.alt}
                      fallbackLabel={item.caption}
                      className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.03] ${
                        item.fit === 'contain' ? 'bg-white object-contain p-1' : 'object-cover'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* TENTANG / VALUES BANNER SECTION */}
        <section
          id="tentang"
          className="bg-[#191278] px-5 py-20 text-white sm:px-8 md:py-28 lg:px-12"
        >
          <div className="mx-auto max-w-[820px] text-center">
            <h2 className="font-display text-balance text-[clamp(1.75rem,3.6vw,2.85rem)] leading-[1.2] text-white">
              Berlandaskan Akhlakul Karimah, Meneladani Sunnah Rasulullah{' '}
              <span className="font-arabic font-normal">ﷺ</span>
            </h2>
            <p className="mx-auto mt-7 max-w-[760px] text-[16px] leading-[1.7] text-white/95 sm:text-[18px]">
              Ummu Sendy Laundry merupakan usaha laundry yang berlandaskan akhlakul karimah dan
              berupaya meneladani sunnah Rasulullah{' '}
              <span className="font-arabic font-normal">ﷺ</span> dalam menjalankan pelayanan. Dengan
              menjunjung amanah, kejujuran, dan menepati janji, kami berkomitmen untuk melayani
              setiap pelanggan dengan sebaik-baiknya.
            </p>
          </div>
        </section>

        {/* FILOSOFI SECTION */}
        <section
          id="filosofi"
          className="bg-white px-5 py-16 sm:px-8 md:py-24 lg:px-12"
        >
          <div className="mx-auto grid max-w-[1260px] grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-14 lg:gap-20">
            <div>
              <p className="font-display text-[20px] text-[#191278] sm:text-[22px]">filosofi</p>
              <h2 className="font-display mt-2 text-balance text-[clamp(2rem,4.2vw,3.35rem)] leading-[1.1] text-[#191278]">
                ummu sendy laundry
              </h2>

              <div className="mt-8 space-y-5 text-[15px] leading-[1.75] text-[#191278] sm:text-[16px]">
                <p>
                  Ummu Sendy Laundry didirikan atas dasar keinginan untuk mencari nafkah yang halal.
                  Di tengah banyaknya cara mencari penghasilan yang tidak sesuai dengan syariat
                  Islam, kami memilih menjalankan usaha sebagai jalan untuk memperoleh rezeki yang
                  halal dan sesuai dengan tuntunan agama. Bagi kami, usaha bukan hanya tentang
                  keuntungan, tetapi juga tentang keberkahan dan cara yang benar dalam menjalaninya.
                </p>
                <p>
                  Berlandaskan ajaran Islam sesuai pemahaman Salafush Shalih, kami berupaya
                  meneladani Rasulullah <span className="font-arabic font-normal">ﷺ</span> dalam
                  setiap aspek usaha. Kami menjunjung tinggi akhlakul karimah, memegang teguh janji,
                  menjaga setiap amanah, serta melayani pelanggan dengan penuh semangat dan tanggung
                  jawab. Melalui Ummu Sendy Laundry, kami ingin menjadikan pelayanan sebagai bagian
                  dari pengamalan nilai-nilai Islam dalam kehidupan sehari-hari.
                </p>
              </div>
            </div>

            {/* Same photo as Hero section replacing the placeholder */}
            <div className="overflow-hidden rounded-2xl shadow-sm">
              <SafeImage
                src={SITE_INFO.heroImage}
                alt="Ummu Sendy Laundry — satuan, kiloan, and dry cleaning"
                fallbackLabel="Ummu Sendy Laundry"
                className="aspect-square w-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* KEUNGGULAN KAMI / TESTIMONIALS SECTION */}
        <section
          id="keunggulan"
          className="bg-[#F2F1FE] px-5 py-16 sm:px-8 md:py-24 lg:px-12"
        >
          <div className="mx-auto max-w-[1260px]">
            <h2 className="font-display text-center text-[clamp(2rem,4vw,3rem)] leading-tight text-[#191278]">
              keunggulan kami
            </h2>

            <div className="mt-10 space-y-6">
              {TESTIMONIALS.map((review) => (
                <article
                  key={review.id}
                  className="border border-[#1A1A1A] bg-white p-6 sm:p-8"
                >
                  <StarRating count={5} />
                  <div className="mt-5 space-y-1 text-[15px] leading-[1.65] text-slate-900 sm:text-[16px]">
                    {review.lines.map((line, index) =>
                      line === '' ? (
                        <div key={index} className="h-3" aria-hidden="true" />
                      ) : (
                        <p key={index}>{line}</p>
                      )
                    )}
                  </div>
                  <p className="mt-5 text-[15px] font-bold text-slate-900">{review.author}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* LOKASI KAMI SECTION (without "Tagline") */}
        <section
          id="lokasi"
          className="bg-white px-5 py-16 sm:px-8 md:py-24 lg:px-12"
        >
          <div className="mx-auto max-w-[1260px]">
            <h2 className="font-display text-[clamp(2rem,4vw,3rem)] leading-tight text-[#191278]">
              Lokasi Kami
            </h2>
            <p className="mt-2 text-[16px] font-medium text-[#191278] sm:text-[17px]">
              temui kami di:
            </p>

            <div className="mt-10 grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12">
              <div className="md:col-span-5">
                <h3 className="text-[22px] font-bold text-[#191278] sm:text-[26px]">
                  {SITE_INFO.cityTitle}
                </h3>
                <p className="mt-3 max-w-[440px] text-[16px] leading-[1.65] text-[#191278]/90">
                  {SITE_INFO.address}
                </p>
                <a
                  href={SITE_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-[16px] font-bold text-[#191278] underline decoration-[#191278]/40 underline-offset-4 transition-colors duration-150 hover:text-[#120c5c] hover:decoration-[#191278] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#191278]"
                >
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Lihat map</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-75" aria-hidden="true" />
                </a>
              </div>

              <div className="md:col-span-7">
                <a
                  href={SITE_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Buka lokasi Ummu Sendy Laundry di Google Maps"
                  className="group block overflow-hidden rounded-full border border-[#191278]/10 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#191278]"
                >
                  <SafeImage
                    src={SITE_INFO.mapImage}
                    alt="Peta lokasi Ummu Sendy laundry and dry cleaning di Google Maps"
                    fallbackLabel="Buka Google Maps"
                    className="aspect-[2/1] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER / KONTAK KAMI */}
      <footer id="kontak" className="bg-[#191278] px-5 pb-10 pt-16 text-white sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1260px]">
          <div className="border border-black bg-white p-8 text-[#191278] sm:p-12 lg:p-14">
            <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-12 md:gap-8 lg:gap-12">
              {/* Left column: circular logo + WhatsApp message form */}
              <div className="md:col-span-5">
                <button
                  type="button"
                  onClick={() => handleNavigate('beranda')}
                  className="group rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#191278]"
                  aria-label="Kembali ke atas"
                >
                  <SafeImage
                    src={SITE_INFO.heroImage}
                    alt="Logo Ummu Sendy Laundry"
                    fallbackLabel="USL"
                    className="h-16 w-16 rounded-full object-cover ring-2 ring-[#191278]/15 transition-transform duration-200 group-hover:scale-105"
                  />
                </button>

                <label
                  htmlFor="whatsapp-message-input"
                  className="mt-6 block text-[16px] font-bold text-[#191278]"
                >
                  hubungi kami untuk laundry disini
                </label>

                <form
                  onSubmit={handleWhatsAppSubmit}
                  className="mt-4 flex flex-col gap-3 sm:flex-row"
                  noValidate
                >
                  <input
                    ref={contactInputRef}
                    id="whatsapp-message-input"
                    type="text"
                    value={waMessage}
                    onChange={(e) => {
                      setWaMessage(e.target.value);
                      if (formNotice) setFormNotice(null);
                    }}
                    placeholder="saya ingin laundry baju ( contoh )"
                    className="h-12 w-full flex-1 border border-[#191278] bg-white px-4 text-[15px] text-slate-900 placeholder:text-slate-500 focus:border-[#191278] focus:outline-2 focus:outline-offset-1 focus:outline-[#191278]"
                  />
                  <button
                    type="submit"
                    className="h-12 shrink-0 cursor-pointer whitespace-nowrap border border-[#191278] bg-white px-6 text-[15px] font-semibold text-[#191278] transition-colors duration-150 hover:bg-[#191278] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#191278]"
                  >
                    Kirim
                  </button>
                </form>

                {formNotice ? (
                  <p
                    role="status"
                    className={`mt-2.5 text-[13px] font-medium ${
                      formNotice.type === 'error' ? 'text-red-700' : 'text-emerald-700'
                    }`}
                  >
                    {formNotice.text}{' '}
                    {formNotice.waUrl ? (
                      <a
                        href={formNotice.waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold underline underline-offset-2"
                      >
                        Klik di sini jika tidak terbuka otomatis
                      </a>
                    ) : null}
                  </p>
                ) : null}

                <p className="mt-4 text-[14px] font-medium text-[#191278]">
                  terimakasih telah berkunjung ke web kami.
                </p>
              </div>

              {/* Middle column: Brand display wordmark */}
              <div className="md:col-span-4 md:pl-4">
                <p className="font-display text-[clamp(2.5rem,4.5vw,3.75rem)] leading-[1.08] text-[#191278]">
                  <span className="block">Ummu</span>
                  <span className="block">sendy</span>
                  <span className="block">laundry</span>
                </p>
              </div>

              {/* Right column: kontak kami with iconic WhatsApp & Gmail logos */}
              <div className="md:col-span-3">
                <h3 className="text-[17px] font-bold text-[#191278]">kontak kami</h3>

                <ul className="mt-5 space-y-4">
                  <li>
                    <a
                      href={directPhoneWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 text-[15px] font-semibold text-[#191278] transition-colors duration-150 hover:text-[#128C7E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#191278]"
                    >
                      <WhatsAppIcon className="h-6 w-6 shrink-0 transition-transform duration-150 group-hover:scale-110" />
                      <span className="tabular-nums underline-offset-4 group-hover:underline">
                        {SITE_INFO.phoneDisplay}
                      </span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${SITE_INFO.email}`}
                      className="group inline-flex items-center gap-3 text-[15px] font-semibold text-[#191278] transition-colors duration-150 hover:text-[#C5221F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#191278]"
                    >
                      <GmailIcon className="h-6 w-6 shrink-0 transition-transform duration-150 group-hover:scale-110" />
                      <span className="break-all underline-offset-4 group-hover:underline">
                        {SITE_INFO.email}
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Footer bottom bar */}
          <div className="mt-8 flex flex-col items-start justify-between gap-4 text-[13px] text-white/90 sm:flex-row sm:items-center">
            <p>© 2026 Ummu Sendy Laundry. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="cursor-pointer underline underline-offset-2 transition-opacity hover:opacity-80"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="cursor-pointer underline underline-offset-2 transition-opacity hover:opacity-80"
              >
                Terms of Service
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('cookies')}
                className="cursor-pointer underline underline-offset-2 transition-opacity hover:opacity-80"
              >
                Cookies Settings
              </button>
            </div>
          </div>
        </div>
      </footer>

      <ImageModal
        items={SERVICE_GALLERY}
        activeIndex={activeImageIndex}
        onClose={() => setActiveImageIndex(null)}
        onChangeIndex={setActiveImageIndex}
      />

      <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
    </div>
  );
}
