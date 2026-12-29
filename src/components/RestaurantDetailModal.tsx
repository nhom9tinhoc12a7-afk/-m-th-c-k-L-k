import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  MapPin,
  Navigation,
  Star,
  Tag,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Restaurant } from '../data/restaurants';

interface RestaurantDetailModalProps {
  restaurant: Restaurant | null;
  onClose: () => void;
  onFocusOnMap: (restaurant: Restaurant) => void;
}

/**
 * Cửa sổ xem chi tiết quán ăn khi người dùng nhấn "Xem chi tiết".
 * Bao gồm: album hình ảnh, giới thiệu quán, món nổi bật, địa chỉ,
 * giờ hoạt động và giá tham khảo, bản đồ Google Maps và nút quay lại danh sách.
 */
export function RestaurantDetailModal({
  restaurant,
  onClose,
  onFocusOnMap,
}: RestaurantDetailModalProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [imageError, setImageError] = useState(false);

  // Đặt lại slide đầu tiên mỗi khi mở một quán mới
  useEffect(() => {
    setActiveSlide(0);
    setImageError(false);
  }, [restaurant?.id]);

  // Hỗ trợ đóng bằng phím Escape và khóa cuộn nền khi modal đang mở
  useEffect(() => {
    if (!restaurant) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        setActiveSlide((prev) => (prev + 1) % restaurant.album.length);
      } else if (event.key === 'ArrowLeft') {
        setActiveSlide((prev) => (prev - 1 + restaurant.album.length) % restaurant.album.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [restaurant, onClose]);

  if (!restaurant) return null;

  const currentPhoto = restaurant.album[activeSlide] ?? restaurant.album[0];

  const handlePrevPhoto = () => {
    setActiveSlide((prev) => (prev - 1 + restaurant.album.length) % restaurant.album.length);
  };

  const handleNextPhoto = () => {
    setActiveSlide((prev) => (prev + 1) % restaurant.album.length);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="restaurant-detail-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B120C]/70 p-3 backdrop-blur-xs sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-[#FCFBF8] shadow-[0_24px_64px_rgba(27,18,12,0.35)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Thanh đầu cửa sổ chi tiết */}
        <div className="flex shrink-0 items-center justify-between border-b border-[#E5DDD2] bg-white px-5 py-3.5 sm:px-7">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#4A2C1D] transition-colors hover:text-[#2D5236] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5842A]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Quay lại danh sách</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ chi tiết"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[#645448] transition-colors hover:bg-[#F3EFE9] hover:text-[#231914] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5842A]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Nội dung có thể cuộn mượt */}
        <div className="flex-1 overflow-y-auto">
          {/* Album hình ảnh quán ăn */}
          <div className="bg-[#231914]">
            <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[16/9]">
              {!imageError ? (
                <img
                  key={`${restaurant.id}-${activeSlide}`}
                  src={currentPhoto.url}
                  alt={currentPhoto.caption}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  style={{ objectPosition: currentPhoto.objectPosition ?? 'center center' }}
                  className={`h-full w-full object-cover transition-transform duration-500 ${
                    currentPhoto.zoomClass ?? ''
                  }`}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#4A2C1D] to-[#231914] p-8 text-center text-[#FCFBF8]">
                  <p className="font-display text-2xl font-semibold">
                    {restaurant.name}
                  </p>
                </div>
              )}

              {/* Lớp phủ mô tả ảnh phía dưới */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1B120C]/85 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 px-5 pb-4 sm:px-7">
                <p className="text-xs text-[#FCFBF8]/95 sm:text-sm">{currentPhoto.caption}</p>
                <span className="shrink-0 text-xs font-medium text-[#E5C178] tabular-nums">
                  {activeSlide + 1} / {restaurant.album.length}
                </span>
              </div>

              {/* Nút chuyển ảnh trước / sau */}
              {restaurant.album.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevPhoto}
                    aria-label="Ảnh trước"
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#1B120C]/55 text-white backdrop-blur-xs transition-colors hover:bg-[#4A2C1D]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextPhoto}
                    aria-label="Ảnh tiếp theo"
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#1B120C]/55 text-white backdrop-blur-xs transition-colors hover:bg-[#4A2C1D]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Dải ảnh thu nhỏ để chọn nhanh trong album */}
            <div className="flex gap-2 overflow-x-auto bg-[#1B120C] px-5 py-3 sm:px-7">
              {restaurant.album.map((photo, idx) => (
                <button
                  key={`${restaurant.id}-thumb-${idx}`}
                  type="button"
                  onClick={() => {
                    setImageError(false);
                    setActiveSlide(idx);
                  }}
                  aria-label={`Chọn ảnh ${idx + 1}: ${photo.caption}`}
                  className={`relative h-14 w-22 shrink-0 cursor-pointer overflow-hidden rounded-lg transition-all ${
                    activeSlide === idx
                      ? 'ring-2 ring-[#D4A64C] ring-offset-2 ring-offset-[#1B120C]'
                      : 'opacity-65 hover:opacity-100'
                  }`}
                >
                  <img
                    src={photo.url}
                    alt=""
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: photo.objectPosition ?? 'center center' }}
                    className={`h-full w-full object-cover ${photo.zoomClass ?? ''}`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Chi tiết thông tin quán */}
          <div className="space-y-8 p-5 sm:p-8">
            {/* Tiêu đề & tóm tắt đánh giá */}
            <div className="border-b border-[#E5DDD2] pb-6">
              <p className="text-xs font-medium text-[#2D5236]">{restaurant.categoryLabel}</p>
              <h2
                id="restaurant-detail-title"
                className="mt-1.5 font-display text-2xl font-bold text-[#231914] sm:text-3xl"
              >
                {restaurant.name}
              </h2>
              <p className="mt-2 text-sm font-medium text-[#4A2C1D]">
                Đặc sản: {restaurant.specialty}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#645448]">
                {restaurant.verifiedRating ? (
                  <span className="inline-flex items-center gap-1.5">
                    <Star
                      className="h-3.5 w-3.5 fill-[#B5842A] text-[#B5842A]"
                      aria-hidden="true"
                    />
                    <strong className="text-[#231914] tabular-nums">
                      {restaurant.verifiedRating}
                    </strong>
                    <span>({restaurant.ratingNote})</span>
                  </span>
                ) : (
                  <a
                    href={restaurant.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#4A2C1D] underline decoration-[#D4A64C] underline-offset-2 hover:text-[#2D5236]"
                  >
                    <Star className="h-3.5 w-3.5 text-[#B5842A]" aria-hidden="true" />
                    <span>{restaurant.ratingNote}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>

            {/* Giới thiệu và món ăn nổi bật */}
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
              <div className="md:col-span-7">
                <h3 className="font-display text-lg font-bold text-[#231914]">
                  Giới thiệu quán
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4A3A30] sm:text-[15px]">
                  {restaurant.fullStory}
                </p>

                <h3 className="mt-7 font-display text-lg font-bold text-[#231914]">
                  Món ăn nổi bật
                </h3>
                <ul className="mt-3 divide-y divide-[#EAE2D7]">
                  {restaurant.highlightDishes.map((dish, idx) => (
                    <li key={dish} className="flex items-start gap-3 py-2.5 text-sm text-[#231914]">
                      <span className="shrink-0 font-semibold text-[#B5842A] tabular-nums">
                        0{idx + 1}.
                      </span>
                      <span>{dish}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Thông tin thực tế (địa chỉ, giờ mở cửa, giá tham khảo) */}
              <div className="space-y-4 md:col-span-5">
                <div className="rounded-xl bg-[#F3EFE9] p-5">
                  <h3 className="font-display text-base font-bold text-[#231914]">
                    Thông tin tham khảo
                  </h3>

                  <dl className="mt-4 space-y-4 text-sm">
                    <div className="flex items-start gap-3">
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2D5236]"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-xs font-medium text-[#645448]">Địa chỉ</dt>
                        <dd className="mt-0.5 font-medium text-[#231914]">{restaurant.address}</dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 border-t border-[#E5DDD2] pt-3.5">
                      <Clock
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2D5236]"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-xs font-medium text-[#645448]">
                          Giờ hoạt động (tham khảo)
                        </dt>
                        <dd className="mt-0.5 font-medium text-[#231914] tabular-nums">
                          {restaurant.openingHours}
                        </dd>
                        <p className="mt-1 text-xs leading-snug text-[#645448]">
                          {restaurant.hoursNote}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 border-t border-[#E5DDD2] pt-3.5">
                      <Tag
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2D5236]"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="text-xs font-medium text-[#645448]">
                          Giá tham khảo
                        </dt>
                        <dd className="mt-0.5 font-medium text-[#231914] tabular-nums">
                          {restaurant.priceReference}
                        </dd>
                        <p className="mt-1 text-xs leading-snug text-[#645448]">
                          {restaurant.priceNote}
                        </p>
                      </div>
                    </div>
                  </dl>
                </div>

                {/* Các nút hành động chính */}
                <div className="flex flex-col gap-2.5">
                  <a
                    href={restaurant.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#4A2C1D] px-4 py-2.5 text-sm font-semibold text-[#FCFBF8] transition-colors hover:bg-[#2D5236]"
                  >
                    <Navigation className="h-4 w-4" />
                    <span>Chỉ đường bằng Google Maps</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => onFocusOnMap(restaurant)}
                    className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#D8CEC0] bg-white px-4 py-2.5 text-sm font-medium text-[#4A2C1D] transition-colors hover:border-[#4A2C1D] hover:bg-[#F3EFE9]"
                  >
                    <MapPin className="h-4 w-4" />
                    <span>Xem vị trí trên bản đồ trang</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Bản đồ Google Maps nhúng trực tiếp theo địa chỉ */}
            <div className="border-t border-[#E5DDD2] pt-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-[#231914]">
                  Bản đồ vị trí Google Maps
                </h3>
                <a
                  href={restaurant.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2D5236] hover:underline"
                >
                  <span>Mở trên Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="mt-3 overflow-hidden rounded-xl border border-[#E5DDD2] bg-[#F3EFE9]">
                <iframe
                  title={`Bản đồ Google Maps đến ${restaurant.name}`}
                  src={restaurant.embedMapUrl}
                  width="100%"
                  height="280"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block w-full border-0"
                />
              </div>
            </div>

            {/* Chân modal: nút quay lại danh sách */}
            <div className="flex items-center justify-between border-t border-[#E5DDD2] pt-5">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-[#D8CEC0] bg-white px-5 py-2 text-sm font-medium text-[#231914] transition-colors hover:bg-[#F3EFE9]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Quay lại danh sách</span>
              </button>

              <p className="text-right text-xs text-[#645448]">
                Tọa độ: <span className="tabular-nums">{restaurant.coordinates.lat.toFixed(4)}, {restaurant.coordinates.lng.toFixed(4)}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
