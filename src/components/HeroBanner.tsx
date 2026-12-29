import { ArrowDown, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { HERO_IMAGE } from '../data/restaurants';

interface HeroBannerProps {
  onExploreClick: () => void;
}

/**
 * Banner trang chủ toàn màn hình với hình ảnh đồi cà phê xanh, núi rừng Tây Nguyên
 * và không gian văn hóa nhà dài, cồng chiêng Đắk Lắk.
 */
export function HeroBanner({ onExploreClick }: HeroBannerProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="trang-chu"
      className="relative flex min-h-[92vh] w-full items-center overflow-hidden bg-[#231914]"
    >
      {/* Ảnh nền đại ngàn Đắk Lắk với lớp fallback phòng lỗi */}
      {!imageError ? (
        <img
          src={HERO_IMAGE}
          alt="Cảnh núi rừng Tây Nguyên, đồi cà phê xanh mướt và nhà dài Ê Đê tại Đắk Lắk lúc bình minh"
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="absolute inset-0 h-full w-full scale-[1.01] object-cover object-center"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#2D5236] via-[#4A2C1D] to-[#231914]"
        />
      )}

      {/* Lớp phủ tương phản giúp chữ đọc rõ ràng trên mọi khung hình */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#1B120C]/85 via-[#1B120C]/45 to-[#1B120C]/35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#1B120C]/75 via-[#1B120C]/35 to-transparent"
      />

      {/* Nội dung chính hiển thị ngay lập tức (zero-latency) */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-20 pt-28 sm:px-8">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-medium tracking-wide text-[#E5C178]">
            Hương vị đại ngàn – Ăn ngon, nhớ mãi Ban Mê
          </p>

          <h1
            className="text-balance font-display font-bold leading-[1.12] tracking-tight text-[#FCFBF8]"
            style={{ fontSize: 'clamp(2.4rem, 4.8vw, 4rem)' }}
          >
            Khám Phá Ẩm Thực Đắk Lắk
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#F3EFE9]/92 sm:text-lg">
            Đến với Đắk Lắk, không chỉ khám phá vẻ đẹp đại ngàn mà còn thưởng thức những món ăn
            mang đậm hương vị Tây Nguyên.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreClick}
              className="group inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-lg bg-[#B5842A] px-7 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#9C7020] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A64C]"
            >
              <span>Khám phá ngay</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <a
              href="#ban-do"
              className="inline-flex min-h-[48px] items-center rounded-lg border border-[#FCFBF8]/35 bg-[#1B120C]/25 px-6 py-3 text-sm font-medium text-[#FCFBF8] backdrop-blur-xs transition-colors duration-200 hover:border-[#FCFBF8]/70 hover:bg-[#FCFBF8]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A64C]"
            >
              Xem bản đồ 5 quán
            </a>
          </div>
        </div>
      </div>

      {/* Gợi ý cuộn xuống phần giới thiệu */}
      <a
        href="#gioi-thieu"
        aria-label="Cuộn xuống phần giới thiệu"
        className="absolute bottom-6 left-1/2 z-10 inline-flex -translate-x-1/2 items-center gap-2 text-xs font-medium tracking-wide text-[#F3EFE9]/80 transition-colors hover:text-white"
      >
        <span>Cuộn để khám phá</span>
        <ArrowDown className="h-3.5 w-3.5" />
      </a>
    </section>
  );
}
