import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';

/**
 * Nút trở về đầu trang, tự động xuất hiện khi người dùng cuộn xuống quá 400px.
 */
export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Trở về đầu trang"
      className={`fixed bottom-6 right-5 z-30 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#4A2C1D] text-[#FCFBF8] shadow-[0_6px_20px_rgba(35,25,20,0.28)] transition-all duration-300 hover:bg-[#2D5236] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5842A] sm:right-7 ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
