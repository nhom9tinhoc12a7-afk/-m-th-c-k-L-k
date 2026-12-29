import { useScrollReveal } from '../hooks/useScrollReveal';

/**
 * Phần giới thiệu nét đặc sắc của văn hóa ẩm thực Buôn Ma Thuột – Đắk Lắk.
 * Bố cục tạp chí du lịch thoáng đãng, không lồng khung rườm rà.
 */
export function IntroSection() {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  const highlights = [
    {
      number: '01.',
      title: 'Hương vị đất đỏ bazan',
      description:
        'Sự giao thoa giữa ẩm thực truyền thống đồng bào Ê Đê và những món ăn đường phố trứ danh suốt nhiều thập kỷ tại Ban Mê.',
    },
    {
      number: '02.',
      title: '5 địa chỉ tuyển chọn',
      description:
        'Từ tô bún đỏ riêu cua bình dị, bánh ướt chồng đĩa vui miệng đến không gian nhà dài cổ và nồi lẩu dê ấm cúng bên gia đình.',
    },
    {
      number: '03.',
      title: 'Thông tin minh bạch',
      description:
        'Địa chỉ, tọa độ bản đồ và giờ mở cửa/giá cả đều có chú thích tham khảo rõ ràng để bạn chủ động kiểm tra trước chuyến đi.',
    },
  ];

  return (
    <section
      id="gioi-thieu"
      ref={ref}
      className={`border-b border-[#E5DDD2] bg-[#FCFBF8] py-20 sm:py-24 ${
        isVisible ? 'reveal-visible' : 'reveal-hidden'
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Khối dẫn nhập 2 cột cân đối */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-widest text-[#2D5236] uppercase">
              Giới thiệu · Buôn Ma Thuột, Đắk Lắk
            </p>
            <h2
              className="text-balance mt-3 font-display font-bold leading-tight text-[#231914]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.65rem)' }}
            >
              Một hành trình vị giác giữa lòng thủ phủ cà phê
            </h2>
          </div>

          <div className="lg:col-span-6">
            <p className="text-base leading-relaxed text-[#645448]">
              Không chỉ níu chân lữ khách bởi tiếng cồng chiêng vang vọng hay những triền đồi cà
              phê xanh ngát, Đắk Lắk còn chinh phục mọi thực khách bằng những món ăn nồng hậu,
              đậm đà. Dưới đây là 5 quán ăn nổi tiếng giúp bạn cảm nhận trọn vẹn nhịp sống và
              hương vị đặc trưng của phố núi Ban Mê.
            </p>
          </div>
        </div>

        {/* 3 cột biên tập ngăn cách bằng đường kẻ mảnh tinh tế */}
        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#E5DDD2] pt-10 md:grid-cols-3 md:gap-10">
          {highlights.map((item) => (
            <div key={item.number} className="flex flex-col">
              <span className="font-display text-2xl font-semibold text-[#B5842A] tabular-nums">
                {item.number}
              </span>
              <h3 className="mt-2.5 text-lg font-semibold text-[#231914]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#645448]">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
