import { ArrowUpRight, MapPin, Navigation, Star } from 'lucide-react';
import { useState } from 'react';
import type { Restaurant } from '../data/restaurants';

interface RestaurantCardProps {
  restaurant: Restaurant;
  onSelectDetail: (restaurant: Restaurant) => void;
}

/**
 * Thẻ giới thiệu từng quán ăn.
 * Hiển thị: ảnh chất lượng cao có hiệu ứng hover zoom, tên quán, địa chỉ,
 * đặc sản, mô tả ngắn, đánh giá (hoặc link kiểm tra xác thực), giá tham khảo,
 * nút "Xem chi tiết" và nút "Chỉ đường".
 */
export function RestaurantCard({ restaurant, onSelectDetail }: RestaurantCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_4px_24px_rgba(35,25,20,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_38px_rgba(35,25,20,0.12)]">
      {/* Khung ảnh món ăn tỷ lệ 4:3 */}
      <button
        type="button"
        onClick={() => onSelectDetail(restaurant)}
        className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#F3EFE9] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#B5842A]"
        aria-label={`Xem chi tiết quán ${restaurant.name}`}
      >
        {!imageError ? (
          <img
            src={restaurant.image}
            alt={`${restaurant.specialty} tại ${restaurant.name}, Buôn Ma Thuột`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F3EFE9] to-[#E5DDD2] p-6 text-center">
            <span className="font-display text-lg font-semibold text-[#4A2C1D]">
              {restaurant.name}
            </span>
            <span className="mt-1 text-xs text-[#645448]">{restaurant.specialty}</span>
          </div>
        )}
      </button>

      {/* Phần nội dung thẻ */}
      <div className="flex flex-1 flex-col p-6">
        {/* Thông tin phân loại & thứ tự dạng chữ thuần (không dùng pill box) */}
        <div className="flex items-center justify-between gap-3 text-xs text-[#645448]">
          <span className="truncate font-medium text-[#2D5236]">{restaurant.categoryLabel}</span>
          <span className="shrink-0 font-semibold text-[#B5842A] tabular-nums">
            0{restaurant.index}
          </span>
        </div>

        {/* Tên quán */}
        <h3 className="mt-2 font-display text-xl font-bold leading-snug text-[#231914] sm:text-[1.35rem]">
          {restaurant.name}
        </h3>

        {/* Đánh giá sao xác thực hoặc liên kết xem đánh giá Google Maps */}
        <div className="mt-2 flex items-center gap-1.5 text-xs">
          {restaurant.verifiedRating ? (
            <>
              <Star className="h-3.5 w-3.5 shrink-0 fill-[#B5842A] text-[#B5842A]" aria-hidden="true" />
              <span className="font-semibold text-[#231914] tabular-nums">
                {restaurant.verifiedRating}
              </span>
              <span className="text-[#645448]" aria-hidden="true">
                ·
              </span>
              <span className="truncate text-[#645448]">Đánh giá tham khảo</span>
            </>
          ) : (
            <a
              href={restaurant.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#645448] underline decoration-[#D6CEBE] underline-offset-2 transition-colors hover:text-[#4A2C1D]"
            >
              <Star className="h-3.5 w-3.5 shrink-0 text-[#B5842A]" aria-hidden="true" />
              <span>Kiểm tra đánh giá trên Google Maps</span>
            </a>
          )}
        </div>

        {/* Đặc sản nổi bật */}
        <p className="mt-3 text-sm font-semibold text-[#4A2C1D]">
          Món nổi bật: <span className="font-medium text-[#231914]">{restaurant.specialty}</span>
        </p>

        {/* Mô tả ngắn */}
        <p className="mt-2 text-sm leading-relaxed text-[#645448]">
          {restaurant.shortDescription}
        </p>

        {/* Địa chỉ và giá tham khảo */}
        <div className="mt-4 space-y-1.5 border-t border-[#F3EFE9] pt-4 text-xs text-[#645448]">
          <p className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2D5236]" aria-hidden="true" />
            <span className="leading-snug text-[#4A3A30]">{restaurant.address}</span>
          </p>
          <p className="flex flex-wrap items-center gap-1.5 pl-5.5 tabular-nums">
            <span className="font-medium text-[#231914]">{restaurant.priceReference}</span>
            <span aria-hidden="true">·</span>
            <span>tham khảo</span>
          </p>
        </div>

        {/* Nhóm 2 nút hành động luôn căn đều ở đáy thẻ */}
        <div className="mt-6 grid grid-cols-2 gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => onSelectDetail(restaurant)}
            className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#4A2C1D] px-3 py-2 text-xs font-semibold text-[#FCFBF8] transition-colors duration-200 hover:bg-[#2D5236] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5842A]"
          >
            <span>Xem chi tiết</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
          </button>

          <a
            href={restaurant.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[#D8CEC0] bg-white px-3 py-2 text-xs font-semibold text-[#4A2C1D] transition-colors duration-200 hover:border-[#4A2C1D] hover:bg-[#F3EFE9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5842A]"
          >
            <Navigation className="h-3.5 w-3.5 shrink-0" />
            <span>Chỉ đường</span>
          </a>
        </div>
      </div>
    </article>
  );
}
