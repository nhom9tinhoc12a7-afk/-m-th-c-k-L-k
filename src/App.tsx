import { Map, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { BackToTop } from './components/BackToTop';
import { FooterSection } from './components/FooterSection';
import { HeroBanner } from './components/HeroBanner';
import { InteractiveMapSection } from './components/InteractiveMapSection';
import { IntroSection } from './components/IntroSection';
import { Navbar } from './components/Navbar';
import { RestaurantCard } from './components/RestaurantCard';
import { RestaurantDetailModal } from './components/RestaurantDetailModal';
import {
  CATEGORY_OPTIONS,
  type FoodCategory,
  RESTAURANTS,
  type Restaurant,
} from './data/restaurants';
import { useScrollReveal } from './hooks/useScrollReveal';

/**
 * Ứng dụng chính: KHÁM PHÁ ẨM THỰC ĐẮK LẮK
 * Slogan: Hương vị đại ngàn – Ăn ngon, nhớ mãi Ban Mê.
 */
export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<FoodCategory>('all');
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);
  const [activeMapRestaurantId, setActiveMapRestaurantId] = useState<string>(RESTAURANTS[0].id);

  const { ref: listSectionRef, isVisible: isListVisible } = useScrollReveal<HTMLElement>(0.05);

  // Lọc danh sách quán ăn theo từ khóa tìm kiếm (tên quán hoặc đặc sản) và danh mục món ăn
  const filteredRestaurants = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return RESTAURANTS.filter((restaurant) => {
      const matchesCategory =
        selectedCategory === 'all' || restaurant.categories.includes(selectedCategory);

      if (!normalizedQuery) return matchesCategory;

      const haystack = `${restaurant.name} ${restaurant.specialty} ${restaurant.address}`.toLowerCase();
      return matchesCategory && haystack.includes(normalizedQuery);
    });
  }, [searchQuery, selectedCategory]);

  // Cuộn mượt tới khu vực danh sách 5 quán ăn
  const scrollToList = () => {
    const target = document.getElementById('danh-sach-quan');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Đóng modal chi tiết và di chuyển tới vị trí quán đó trên bản đồ tương tác
  const handleFocusOnMap = (restaurant: Restaurant) => {
    setActiveMapRestaurantId(restaurant.id);
    setSelectedRestaurant(null);
    const mapSection = document.getElementById('ban-do');
    if (mapSection) {
      setTimeout(() => {
        mapSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  };

  // Xóa toàn bộ bộ lọc và ô tìm kiếm
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
  };

  return (
    <div className="min-h-screen bg-[#FCFBF8] text-[#231914]">
      {/* Thanh menu cố định */}
      <Navbar onExploreClick={scrollToList} />

      <main>
        {/* Banner trang chủ */}
        <HeroBanner onExploreClick={scrollToList} />

        {/* Giới thiệu phong cách du lịch – ẩm thực Tây Nguyên */}
        <IntroSection />

        {/* Danh sách 5 quán ăn kết hợp tìm kiếm & bộ lọc */}
        <section
          id="danh-sach-quan"
          ref={listSectionRef}
          className={`scroll-mt-16 bg-[#FCFBF8] py-20 sm:py-24 ${
            isListVisible ? 'reveal-visible' : 'reveal-hidden'
          }`}
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            {/* Tiêu đề danh sách */}
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-widest text-[#2D5236] uppercase">
                  Danh sách tuyển chọn
                </p>
                <h2
                  className="text-balance mt-2.5 font-display font-bold leading-tight text-[#231914]"
                  style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.65rem)' }}
                >
                  5 quán ăn ngon nổi tiếng tại Đắk Lắk
                </h2>
              </div>

              <p className="text-sm text-[#645448] tabular-nums">
                Hiển thị <strong className="text-[#231914]">{filteredRestaurants.length}</strong> /{' '}
                {RESTAURANTS.length} địa điểm
              </p>
            </div>

            {/* Thanh tìm kiếm theo tên quán và bộ lọc theo loại món */}
            <div className="mt-10 flex flex-col gap-4 border-y border-[#E5DDD2] py-5 lg:flex-row lg:items-center lg:justify-between">
              {/* Bộ lọc phân loại món ăn */}
              <div
                role="tablist"
                aria-label="Lọc quán ăn theo loại món"
                className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0"
              >
                {CATEGORY_OPTIONS.map((category) => {
                  const isActive = selectedCategory === category.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B5842A] sm:text-sm ${
                        isActive
                          ? 'bg-[#4A2C1D] text-[#FCFBF8]'
                          : 'bg-[#F3EFE9] text-[#4A3A30] hover:bg-[#E5DDD2] hover:text-[#231914]'
                      }`}
                    >
                      {category.label}
                    </button>
                  );
                })}
              </div>

              {/* Ô tìm kiếm quán ăn theo tên hoặc đặc sản */}
              <div className="relative w-full shrink-0 lg:w-72">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#645448]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm tên quán hoặc món ăn..."
                  aria-label="Tìm kiếm quán ăn theo tên"
                  className="min-h-[42px] w-full rounded-lg border border-[#D8CEC0] bg-white pl-10 pr-9 text-sm text-[#231914] placeholder:text-[#8E7C70] transition-colors focus:border-[#4A2C1D] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Xóa từ khóa tìm kiếm"
                    className="absolute right-2.5 top-1/2 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-[#645448] hover:bg-[#F3EFE9] hover:text-[#231914]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Lưới thẻ 5 quán ăn (kèm thẻ điều hướng bản đồ khi hiện đủ 5 quán để cân đối 3 cột) */}
            {filteredRestaurants.length > 0 ? (
              <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                {filteredRestaurants.map((restaurant) => (
                  <RestaurantCard
                    key={restaurant.id}
                    restaurant={restaurant}
                    onSelectDetail={setSelectedRestaurant}
                  />
                ))}

                {filteredRestaurants.length === 5 && (
                  <div className="flex flex-col justify-between rounded-2xl bg-[#2D5236] p-7 text-[#FCFBF8] shadow-[0_4px_24px_rgba(35,25,20,0.08)]">
                    <div>
                      <Map className="h-8 w-8 text-[#D4A64C]" aria-hidden="true" />
                      <h3 className="mt-5 font-display text-2xl font-bold leading-snug">
                        Lên lịch trình ăn ngon khắp Ban Mê
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#E5DDD2]/90">
                        Cả 5 địa điểm đều nằm quanh trung tâm TP. Buôn Ma Thuột, rất thuận tiện để
                        bạn ghé lần lượt từ bữa sáng đến tối muộn.
                      </p>
                    </div>

                    <div className="mt-8 border-t border-[#FCFBF8]/20 pt-5">
                      <a
                        href="#ban-do"
                        className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#B5842A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9C7020]"
                      >
                        Mở bản đồ tương tác
                      </a>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="mt-12 rounded-2xl border border-[#E5DDD2] bg-[#F3EFE9]/60 px-6 py-14 text-center">
                <h3 className="font-display text-xl font-bold text-[#231914]">
                  Không tìm thấy quán ăn phù hợp
                </h3>
                <p className="mt-2 text-sm text-[#645448]">
                  Hãy thử từ khóa khác hoặc đặt lại bộ lọc để xem toàn bộ 5 quán nổi tiếng tại Đắk
                  Lắk.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-6 inline-flex min-h-[42px] cursor-pointer items-center justify-center rounded-lg bg-[#4A2C1D] px-5 py-2 text-sm font-semibold text-[#FCFBF8] transition-colors hover:bg-[#2D5236]"
                >
                  Hiển thị tất cả 5 quán
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Bản đồ tương tác 5 địa điểm */}
        <InteractiveMapSection
          restaurants={RESTAURANTS}
          activeRestaurantId={activeMapRestaurantId}
          onSelectRestaurant={(restaurant) => setActiveMapRestaurantId(restaurant.id)}
          onOpenDetail={setSelectedRestaurant}
        />
      </main>

      {/* Phần liên hệ & chân trang */}
      <FooterSection />

      {/* Nút trở về đầu trang */}
      <BackToTop />

      {/* Cửa sổ xem chi tiết quán ăn */}
      <RestaurantDetailModal
        restaurant={selectedRestaurant}
        onClose={() => setSelectedRestaurant(null)}
        onFocusOnMap={handleFocusOnMap}
      />
    </div>
  );
}
