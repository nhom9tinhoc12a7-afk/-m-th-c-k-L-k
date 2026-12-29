import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface NavbarProps {
  onExploreClick: () => void;
}

const NAV_LINKS = [
  { href: '#trang-chu', label: 'Trang chủ' },
  { href: '#gioi-thieu', label: 'Giới thiệu' },
  { href: '#danh-sach-quan', label: 'Quán ăn' },
  { href: '#ban-do', label: 'Bản đồ' },
  { href: '#lien-he', label: 'Liên hệ' },
];

/**
 * Thanh điều hướng cố định khi cuộn trang.
 * Thiết kế 3 vùng cân đối: Logo bên trái – 5 liên kết giữa – 1 nút hành động chính bên phải.
 */
export function Navbar({ onExploreClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || mobileMenuOpen
          ? 'border-b border-[#E5DDD2] bg-[#FCFBF8]/95 text-[#231914] shadow-[0_2px_20px_rgba(35,25,20,0.06)] backdrop-blur-md'
          : 'bg-gradient-to-b from-[#1E130D]/70 to-transparent text-[#FCFBF8]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Vùng 1: Logo ly cà phê kết hợp biểu tượng núi rừng Tây Nguyên */}
        <a
          href="#trang-chu"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5842A]"
          aria-label="Khám Phá Ẩm Thực Đắk Lắk – Về đầu trang"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
          >
            {/* Dãy núi Tây Nguyên cách điệu */}
            <path
              d="M4 13L10.5 6L16 11.5L21 7L28 13"
              stroke={scrolled || mobileMenuOpen ? '#2D5236' : '#D4A64C'}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Ly cà phê phin Buôn Ma Thuột */}
            <path
              d="M8 16H22V21C22 24.3137 19.3137 27 16 27H14C10.6863 27 8 24.3137 8 21V16Z"
              fill={scrolled || mobileMenuOpen ? '#4A2C1D' : '#FCFBF8'}
            />
            <path
              d="M22 17.5H24C25.6569 17.5 27 18.8431 27 20.5C27 22.1569 25.6569 23.5 24 23.5H22"
              stroke={scrolled || mobileMenuOpen ? '#4A2C1D' : '#FCFBF8'}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M7 27.5H23"
              stroke={scrolled || mobileMenuOpen ? '#B5842A' : '#D4A64C'}
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <span className="font-display text-lg font-bold tracking-tight">
            Ẩm Thực Đắk Lắk
          </span>
        </a>

        {/* Vùng 2: 5 liên kết điều hướng trên một dòng */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden items-center gap-7 text-sm font-medium md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`group relative shrink-0 whitespace-nowrap py-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5842A] ${
                scrolled
                  ? 'text-[#4A3A30] hover:text-[#231914]'
                  : 'text-[#FCFBF8]/90 hover:text-white'
              }`}
            >
              {link.label}
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 transition-transform duration-200 group-hover:scale-x-100 ${
                  scrolled ? 'bg-[#B5842A]' : 'bg-[#D4A64C]'
                }`}
              />
            </a>
          ))}
        </nav>

        {/* Vùng 3: 1 nút hành động chính trên desktop + nút menu trên mobile */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onExploreClick}
            className={`hidden shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5842A] md:inline-flex ${
              scrolled
                ? 'bg-[#4A2C1D] text-[#FCFBF8] hover:bg-[#2D5236]'
                : 'bg-[#B5842A] text-white hover:bg-[#9C7020]'
            }`}
          >
            Khám phá ngay
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg transition-colors md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5842A] ${
              scrolled || mobileMenuOpen
                ? 'text-[#231914] hover:bg-[#F3EFE9]'
                : 'text-white hover:bg-white/15'
            }`}
            aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu điều hướng'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu trượt xuống dành cho điện thoại và máy tính bảng nhỏ */}
      {mobileMenuOpen && (
        <nav
          aria-label="Điều hướng di động"
          className="border-t border-[#E5DDD2] bg-[#FCFBF8] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#231914] transition-colors hover:bg-[#F3EFE9] hover:text-[#4A2C1D]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onExploreClick();
              }}
              className="mt-2 flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#4A2C1D] px-4 text-sm font-semibold text-[#FCFBF8] transition-colors hover:bg-[#2D5236]"
            >
              Khám phá ngay
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
