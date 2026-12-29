import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';
import { SafeImage } from './BrandIcons';

interface NavbarProps {
  onNavigate: (sectionId: string, focusContactInput?: boolean) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleLinkClick = (sectionId: string, focusInput = false) => {
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    onNavigate(sectionId, focusInput);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#191278] text-white shadow-sm">
      <div className="mx-auto flex h-[76px] max-w-[1320px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        {/* Circular hero photo replacing "Logo" */}
        <button
          type="button"
          onClick={() => handleLinkClick('beranda')}
          className="group flex shrink-0 items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          aria-label="Kembali ke beranda Ummu Sendy Laundry"
        >
          <SafeImage
            src={SITE_INFO.heroImage}
            alt="Logo Ummu Sendy Laundry"
            fallbackLabel="USL"
            className="h-12 w-12 rounded-full object-cover ring-2 ring-white/35 transition-transform duration-200 group-hover:scale-105"
          />
        </button>

        {/* Desktop navigation links matching PDF 2_053d69c6.pdf */}
        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-8 text-[16px] font-medium md:flex"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('filosofi')}
            className="whitespace-nowrap shrink-0 cursor-pointer py-1 text-white/95 transition-colors duration-150 hover:text-white hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Filosofi
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('tentang')}
            className="whitespace-nowrap shrink-0 cursor-pointer py-1 text-white/95 transition-colors duration-150 hover:text-white hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Tentang
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('keunggulan')}
            className="whitespace-nowrap shrink-0 cursor-pointer py-1 text-white/95 transition-colors duration-150 hover:text-white hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Keunggulan
          </button>

          {/* Dropdown layanan -> Lokasi / Kontak */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
              className="flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap py-1 text-white/95 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <span>layanan</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {dropdownOpen ? (
              <div
                role="menu"
                className="absolute left-0 top-[calc(100%+18px)] z-50 min-w-[160px] border border-black/40 bg-[#191278] py-2 shadow-xl"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleLinkClick('lokasi')}
                  className="block w-full cursor-pointer px-6 py-3 text-left text-[16px] font-medium text-white transition-colors duration-150 hover:bg-white/10 focus-visible:bg-white/10 focus-visible:outline-none"
                >
                  Lokasi
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleLinkClick('kontak')}
                  className="block w-full cursor-pointer px-6 py-3 text-left text-[16px] font-medium text-white transition-colors duration-150 hover:bg-white/10 focus-visible:bg-white/10 focus-visible:outline-none"
                >
                  Kontak
                </button>
              </div>
            ) : null}
          </div>
        </nav>

        {/* Primary CTA button */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => handleLinkClick('kontak', true)}
            className="hidden cursor-pointer whitespace-nowrap shrink-0 rounded-full border border-[#191278] bg-white px-6 py-2.5 text-[15px] font-semibold text-[#191278] transition-all duration-150 hover:bg-[#F2F1FE] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:inline-flex"
          >
            Ingin laundry disini?
          </button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-white md:hidden"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer menu */}
      {mobileMenuOpen ? (
        <div className="border-t border-white/15 bg-[#191278] px-5 pb-6 pt-3 md:hidden">
          <nav aria-label="Navigasi seluler" className="flex flex-col space-y-1 text-[16px] font-medium">
            <button
              type="button"
              onClick={() => handleLinkClick('filosofi')}
              className="rounded-lg px-3 py-3 text-left text-white transition-colors hover:bg-white/10"
            >
              Filosofi
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('tentang')}
              className="rounded-lg px-3 py-3 text-left text-white transition-colors hover:bg-white/10"
            >
              Tentang
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('keunggulan')}
              className="rounded-lg px-3 py-3 text-left text-white transition-colors hover:bg-white/10"
            >
              Keunggulan
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('layanan')}
              className="rounded-lg px-3 py-3 text-left text-white transition-colors hover:bg-white/10"
            >
              layanan
            </button>
            <div className="ml-4 flex flex-col border-l border-white/25 pl-3">
              <button
                type="button"
                onClick={() => handleLinkClick('lokasi')}
                className="rounded-lg px-3 py-2.5 text-left text-[15px] text-white/90 transition-colors hover:bg-white/10"
              >
                Lokasi
              </button>
              <button
                type="button"
                onClick={() => handleLinkClick('kontak')}
                className="rounded-lg px-3 py-2.5 text-left text-[15px] text-white/90 transition-colors hover:bg-white/10"
              >
                Kontak
              </button>
            </div>
            <div className="pt-3">
              <button
                type="button"
                onClick={() => handleLinkClick('kontak', true)}
                className="w-full rounded-full bg-white px-6 py-3 text-center text-[15px] font-semibold text-[#191278] transition-colors hover:bg-[#F2F1FE]"
              >
                Ingin laundry disini?
              </button>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
