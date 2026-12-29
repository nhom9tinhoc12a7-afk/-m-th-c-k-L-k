import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { Restaurant } from '../data/restaurants';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface InteractiveMapSectionProps {
  restaurants: Restaurant[];
  activeRestaurantId: string;
  onSelectRestaurant: (restaurant: Restaurant) => void;
  onOpenDetail: (restaurant: Restaurant) => void;
}

/**
 * Khu vực Bản đồ tương tác hiển thị đồng thời cả 5 quán ăn tại TP. Buôn Ma Thuột.
 * - Sử dụng nền bản đồ tương tác miễn phí (Leaflet + CartoDB Voyager / OpenStreetMap) để chạy ổn định
 *   ngay trong Preview mà không cần API key trả phí.
 * - Mỗi quán ăn có một marker riêng đánh số 1–5; nhấn vào marker hoặc danh sách sẽ hiển thị
 *   tên quán, địa chỉ và nút mở Google Maps chỉ đường.
 * - HƯỚNG DẪN NẾU MUỐN ĐỔI SANG GOOGLE MAPS JAVASCRIPT API:
 *   1. Thêm biến VITE_GOOGLE_MAPS_API_KEY="KHÓA_API_CỦA_BẠN" vào tệp .env (cấu hình trong Secrets / hosting).
 *   2. Cài đặt gói @vis.gl/react-google-maps và thay lớp bản đồ Leaflet bằng <APIProvider> + <Map>.
 *   3. Giới hạn HTTP referrer và chỉ bật Maps JavaScript API để bảo vệ khóa.
 */
export function InteractiveMapSection({
  restaurants,
  activeRestaurantId,
  onSelectRestaurant,
  onOpenDetail,
}: InteractiveMapSectionProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});
  const { ref: sectionRef, isVisible } = useScrollReveal<HTMLElement>();

  // Khởi tạo bản đồ Leaflet một lần duy nhất
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      scrollWheelZoom: false,
      zoomControl: true,
    }).setView([12.6915, 108.0595], 14);

    // Nền bản đồ Voyager sáng, ấm, phù hợp với bảng màu du lịch Tây Nguyên
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions" target="_blank" rel="noopener noreferrer">CARTO</a>',
      maxZoom: 19,
    }).addTo(map);

    mapInstanceRef.current = map;

    const bounds: L.LatLngExpression[] = [];

    restaurants.forEach((restaurant) => {
      const icon = L.divIcon({
        className: '',
        html: `<div class="daklak-marker-pin${
          restaurant.id === activeRestaurantId ? ' daklak-marker-pin--active' : ''
        }" role="button" aria-label="${restaurant.index}. ${restaurant.name}">${
          restaurant.index
        }</div>`,
        iconSize: [34, 34],
        iconAnchor: [17, 17],
        popupAnchor: [0, -18],
      });

      const marker = L.marker([restaurant.coordinates.lat, restaurant.coordinates.lng], {
        icon,
        title: restaurant.name,
      }).addTo(map);

      // Nội dung popup an toàn (escape chuỗi tĩnh từ dữ liệu nội bộ)
      const popupContainer = document.createElement('div');
      popupContainer.className = 'p-4';
      popupContainer.innerHTML = `
        <div class="text-[11px] font-semibold tracking-wide text-[#2D5236] mb-1">
          Địa điểm 0${restaurant.index} · ${restaurant.specialty}
        </div>
        <div class="text-base font-bold text-[#231914] leading-snug" style="font-family: 'Playfair Display', Georgia, serif;">
          ${restaurant.name}
        </div>
        <p class="mt-1.5 text-xs text-[#645448] leading-relaxed">
          ${restaurant.address}
        </p>
        <div class="mt-3 flex items-center gap-2">
          <a
            href="${restaurant.directionsUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#4A2C1D] px-3 py-2 text-xs font-semibold text-white no-underline transition-colors hover:bg-[#2D5236]"
          >
            Chỉ đường Google Maps
          </a>
        </div>
      `;

      marker.bindPopup(popupContainer, { maxWidth: 280 });
      marker.on('click', () => {
        onSelectRestaurant(restaurant);
      });

      markersRef.current[restaurant.id] = marker;
      bounds.push([restaurant.coordinates.lat, restaurant.coordinates.lng]);
    });

    if (bounds.length > 0) {
      map.fitBounds(bounds as L.LatLngBoundsExpression, { padding: [48, 48] });
    }

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      markersRef.current = {};
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Cập nhật trạng thái marker nổi bật và mở popup khi chọn quán từ danh sách
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    restaurants.forEach((restaurant) => {
      const marker = markersRef.current[restaurant.id];
      if (!marker) return;

      const isActive = restaurant.id === activeRestaurantId;
      marker.setIcon(
        L.divIcon({
          className: '',
          html: `<div class="daklak-marker-pin${
            isActive ? ' daklak-marker-pin--active' : ''
          }" role="button" aria-label="${restaurant.index}. ${restaurant.name}">${
            restaurant.index
          }</div>`,
          iconSize: [34, 34],
          iconAnchor: [17, 17],
          popupAnchor: [0, -18],
        })
      );
    });

    const activeItem = restaurants.find((r) => r.id === activeRestaurantId);
    const activeMarker = activeRestaurantId ? markersRef.current[activeRestaurantId] : undefined;
    if (activeItem && activeMarker) {
      map.flyTo([activeItem.coordinates.lat, activeItem.coordinates.lng], 15, {
        duration: 0.7,
      });
      activeMarker.openPopup();
    }
  }, [activeRestaurantId, restaurants]);

  const activeRestaurant =
    restaurants.find((item) => item.id === activeRestaurantId) ?? restaurants[0];

  const handleResetOverview = () => {
    const map = mapInstanceRef.current;
    if (!map) return;
    const bounds = restaurants.map((r) => [r.coordinates.lat, r.coordinates.lng] as L.LatLngExpression);
    map.fitBounds(bounds as L.LatLngBoundsExpression, { padding: [48, 48] });
  };

  return (
    <section
      id="ban-do"
      ref={sectionRef}
      className={`border-t border-[#E5DDD2] bg-[#F3EFE9] py-20 sm:py-24 ${
        isVisible ? 'reveal-visible' : 'reveal-hidden'
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Tiêu đề section */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-[#2D5236] uppercase">
              Bản đồ hành trình · Buôn Ma Thuột
            </p>
            <h2
              className="text-balance mt-2.5 font-display font-bold leading-tight text-[#231914]"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)' }}
            >
              Vị trí 5 quán ăn trên bản đồ
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#645448] sm:text-base">
              Nhấn vào từng ghim số trên bản đồ hoặc chọn quán ở danh sách bên cạnh để xem địa
              chỉ và mở chỉ đường trực tiếp trên Google Maps.
            </p>
          </div>

          <button
            type="button"
            onClick={handleResetOverview}
            className="inline-flex min-h-[40px] w-fit shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#D8CEC0] bg-white px-4 py-2 text-xs font-semibold text-[#4A2C1D] transition-colors hover:border-[#4A2C1D] hover:bg-[#FCFBF8]"
          >
            Xem toàn bộ 5 điểm
          </button>
        </div>

        {/* Khối bản đồ & danh sách đồng bộ 2 cột */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Danh sách 5 địa điểm */}
          <div className="flex flex-col gap-2.5 lg:col-span-4">
            {restaurants.map((restaurant) => {
              const isActive = restaurant.id === activeRestaurant.id;
              return (
                <div
                  key={restaurant.id}
                  className={`rounded-xl border transition-all duration-200 ${
                    isActive
                      ? 'border-[#B5842A] bg-white shadow-[0_6px_24px_rgba(35,25,20,0.08)]'
                      : 'border-[#E5DDD2] bg-[#FCFBF8] hover:border-[#C8B9A6] hover:bg-white'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectRestaurant(restaurant)}
                    className="flex w-full cursor-pointer items-start gap-3.5 p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#B5842A]"
                  >
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold tabular-nums transition-colors ${
                        isActive
                          ? 'bg-[#B5842A] text-white'
                          : 'bg-[#4A2C1D] text-[#FCFBF8]'
                      }`}
                    >
                      {restaurant.index}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-display text-base font-bold text-[#231914]">
                        {restaurant.name}
                      </h3>
                      <p className="mt-0.5 truncate text-xs text-[#645448]">{restaurant.address}</p>
                    </div>
                  </button>

                  {isActive && (
                    <div className="flex items-center gap-2 border-t border-[#F3EFE9] px-4 py-3">
                      <a
                        href={restaurant.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#4A2C1D] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#2D5236]"
                      >
                        <Navigation className="h-3.5 w-3.5" />
                        <span>Chỉ đường</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => onOpenDetail(restaurant)}
                        className="inline-flex min-h-[36px] cursor-pointer items-center justify-center rounded-lg border border-[#D8CEC0] px-3 text-xs font-medium text-[#4A2C1D] transition-colors hover:bg-[#F3EFE9]"
                      >
                        Chi tiết
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Khung bản đồ tương tác */}
          <div className="daklak-map-container relative flex flex-col overflow-hidden rounded-2xl border border-[#E5DDD2] bg-white shadow-[0_8px_30px_rgba(35,25,20,0.08)] lg:col-span-8">
            <div
              ref={mapContainerRef}
              className="h-[420px] w-full flex-1 lg:min-h-[480px]"
              aria-label="Bản đồ tương tác vị trí 5 quán ăn nổi tiếng tại Buôn Ma Thuột, Đắk Lắk"
            />

            {/* Thanh thông tin địa điểm đang chọn ngay dưới bản đồ */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5DDD2] bg-white px-5 py-3.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#B5842A]" aria-hidden="true" />
                <div className="min-w-0 text-xs sm:text-sm">
                  <span className="font-semibold text-[#231914]">{activeRestaurant.name}</span>
                  <span className="mx-1.5 text-[#C8B9A6]" aria-hidden="true">
                    ·
                  </span>
                  <span className="truncate text-[#645448]">{activeRestaurant.address}</span>
                </div>
              </div>

              <a
                href={activeRestaurant.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#2D5236] hover:underline"
              >
                <span>Mở trên Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Ghi chú kỹ thuật ngắn gọn về vị trí cấu hình Google Maps API Key */}
        <p className="mt-5 text-xs leading-relaxed text-[#645448]">
          Ghi chú: Tọa độ 5 quán ăn được định vị tại TP. Buôn Ma Thuột để hiển thị ngay trên bản
          đồ tương tác mà không cần khóa API. Nếu muốn chuyển sang Google Maps JavaScript API, bạn
          có thể cấu hình biến môi trường <code className="rounded bg-[#E5DDD2]/70 px-1.5 py-0.5 text-[#231914]">VITE_GOOGLE_MAPS_API_KEY</code> trong tệp <code className="rounded bg-[#E5DDD2]/70 px-1.5 py-0.5 text-[#231914]">.env</code> và thay thế component bản đồ tại <code className="rounded bg-[#E5DDD2]/70 px-1.5 py-0.5 text-[#231914]">InteractiveMapSection.tsx</code>.
        </p>
      </div>
    </section>
  );
}
