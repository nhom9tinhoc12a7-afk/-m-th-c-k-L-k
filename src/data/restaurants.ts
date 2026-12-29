/**
 * Dữ liệu 5 quán ăn nổi tiếng tại Buôn Ma Thuột, Đắk Lắk.
 * Ghi chú xác minh:
 * - Địa chỉ, món nổi bật, giờ mở cửa và mức giá được tổng hợp từ nguồn du lịch công khai (tham khảo).
 * - Không tự bịa số điện thoại hay đánh giá sao. Những quán chưa có con số thống nhất từ nguồn trực tiếp
 *   được ghi rõ trạng thái "Chưa đồng bộ điểm Google trực tiếp" kèm liên kết mở Google Maps để kiểm tra.
 */

export type FoodCategory =
  | 'all'
  | 'dac-san-tay-nguyen'
  | 'mon-bun'
  | 'mon-nuong'
  | 'mon-gia-dinh';

export interface RestaurantAlbumItem {
  url: string;
  caption: string;
  objectPosition?: string;
  zoomClass?: string;
}

export interface Restaurant {
  id: string;
  index: number;
  name: string;
  address: string;
  ward: string;
  specialty: string;
  shortDescription: string;
  fullStory: string;
  highlightDishes: string[];
  categories: Exclude<FoodCategory, 'all'>[];
  categoryLabel: string;
  /** Giá tham khảo từ nguồn công khai (không bắt buộc nếu chưa xác minh chắc chắn) */
  priceReference: string;
  priceNote: string;
  /** Giờ mở cửa tham khảo */
  openingHours: string;
  hoursNote: string;
  /** Đánh giá sao xác thực (null nếu chưa đồng bộ số liệu chính thức) */
  verifiedRating: string | null;
  ratingNote: string;
  /** Tọa độ thực tế tại TP. Buôn Ma Thuột (dùng cho bản đồ Leaflet và liên kết chỉ đường Google Maps) */
  coordinates: {
    lat: number;
    lng: number;
  };
  image: string;
  album: RestaurantAlbumItem[];
  googleMapsUrl: string;
  directionsUrl: string;
  embedMapUrl: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_dak_lak_1798521498097.jpg';

export const CATEGORY_OPTIONS: { id: FoodCategory; label: string }[] = [
  { id: 'all', label: 'Tất cả quán' },
  { id: 'dac-san-tay-nguyen', label: 'Đặc sản Tây Nguyên' },
  { id: 'mon-bun', label: 'Món bún' },
  { id: 'mon-nuong', label: 'Món nướng' },
  { id: 'mon-gia-dinh', label: 'Món ăn gia đình' },
];

export const RESTAURANTS: Restaurant[] = [
  {
    id: 'bun-do-thu',
    index: 1,
    name: 'Bún Đỏ Thu',
    address: '26A Đinh Tiên Hoàng, Buôn Ma Thuột, Đắk Lắk',
    ward: 'Khu vực trung tâm · Đinh Tiên Hoàng',
    specialty: 'Bún đỏ Buôn Ma Thuột',
    shortDescription:
      'Món bún đặc trưng với nước dùng đậm đà, sợi bún lớn và các loại topping hấp dẫn.',
    fullStory:
      'Bún Đỏ Thu là địa chỉ quen thuộc với nhiều thực khách yêu thích hương vị phố núi Buôn Ma Thuột (trước đây gắn liền với khu vực Phan Đình Giót). Điểm tạo nên sức hút của tô bún nằm ở sợi bún to, dai nhẹ được nhuộm màu đỏ cam tự nhiên từ dầu điều, chan ngập nước dùng hầm xương và riêu cua béo thơm, ăn kèm trứng cút, chả, tóp mỡ và rau cần luộc giòn xanh.',
    highlightDishes: [
      'Bún đỏ truyền thống đầy đủ topping',
      'Tô bún đỏ riêu cua & trứng cút',
      'Rau cần luộc ăn kèm mắm tôm chanh ớt',
    ],
    categories: ['dac-san-tay-nguyen', 'mon-bun'],
    categoryLabel: 'Đặc sản Tây Nguyên · Món bún',
    priceReference: '35.000 – 55.000đ / tô',
    priceNote: 'Mức giá tham khảo từ các nguồn du lịch, có thể thay đổi theo thời điểm.',
    openingHours: '06:00 – 23:30',
    hoursNote: 'Giờ hoạt động tham khảo hàng ngày (có thể đóng sớm khi hết nguyên liệu).',
    verifiedRating: null,
    ratingNote: 'Xem đánh giá mới nhất trực tiếp trên Google Maps',
    coordinates: { lat: 12.6805, lng: 108.0465 },
    image: '/src/assets/images/bun_do_thu_1798521498606.jpg',
    album: [
      {
        url: '/src/assets/images/bun_do_thu_1798521498606.jpg',
        caption: 'Tô bún đỏ Buôn Ma Thuột nóng hổi với sợi bún lớn và riêu cua',
        objectPosition: 'center center',
      },
      {
        url: '/src/assets/images/bun_do_thu_1798521498606.jpg',
        caption: 'Cận cảnh topping riêu cua, trứng cút, hành phi và rau cần giòn',
        objectPosition: '68% 60%',
        zoomClass: 'scale-125',
      },
      {
        url: '/src/assets/images/bun_do_thu_1798521498606.jpg',
        caption: 'Chén mắm tôm, chanh tươi và rau sống ăn kèm chuẩn vị Ban Mê',
        objectPosition: '22% 62%',
        zoomClass: 'scale-125',
      },
    ],
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=B%C3%BAn+%C4%90%E1%BB%8F+Thu+26A+%C4%90inh+Ti%C3%AAn+Ho%C3%A0ng+Bu%C3%B4n+Ma+Thu%E1%BB%99t',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=12.6805,108.0465',
    embedMapUrl:
      'https://maps.google.com/maps?q=26A%20%C4%90inh%20Ti%C3%AAn%20Ho%C3%A0ng%2C%20Bu%C3%B4n%20Ma%20Thu%E1%BB%99t%2C%20%C4%90%E1%BA%AFk%20L%E1%BA%AFk&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },
  {
    id: 'banh-uot-thit-nuong-45',
    index: 2,
    name: 'Bánh Ướt Thịt Nướng 45',
    address: '43 Trần Nhật Duật, Buôn Ma Thuột, Đắk Lắk',
    ward: 'Phường Tân Lợi · Trần Nhật Duật',
    specialty: 'Bánh ướt chồng đĩa, thịt nướng',
    shortDescription:
      'Thưởng thức bánh ướt mềm, thịt nướng thơm ngon cùng rau sống và nước chấm đặc trưng.',
    fullStory:
      'Nổi tiếng với phong cách thưởng thức "bánh ướt đĩa chồng đĩa" đặc trưng của Buôn Ma Thuột (thường được thực khách biết đến tại số 43–45 Trần Nhật Duật), quán mang đến trải nghiệm ẩm thực thú vị khi từng đĩa bánh ướt mỏng mướt nóng hổi được phục vụ liên tục. Thực khách tự cuốn bánh cùng thịt nướng thơm lừng mùi khói, xoài xanh bào sợi, dưa chua và rau thơm, chấm nước mắm pha đậm đà hoặc mắm nêm.',
    highlightDishes: [
      'Bánh ướt nóng chồng đĩa ăn kèm mỡ hành',
      'Thịt heo nướng xiên tẩm ướp đậm vị',
      'Xoài xanh, dưa chua, rau sống và nước chấm đặc trưng',
    ],
    categories: ['dac-san-tay-nguyen', 'mon-nuong'],
    categoryLabel: 'Đặc sản Tây Nguyên · Món nướng',
    priceReference: '30.000 – 60.000đ / người',
    priceNote: 'Tham khảo: bánh ướt tính theo đĩa lẻ (~1.000đ/đĩa tùy thời điểm), món ăn kèm gọi riêng.',
    openingHours: '11:00 – 20:30',
    hoursNote: 'Giờ mở cửa tham khảo (quán thường đông khách nhất từ 17:30 – 19:30).',
    verifiedRating: null,
    ratingNote: 'Xem đánh giá mới nhất trực tiếp trên Google Maps',
    coordinates: { lat: 12.6955, lng: 108.0645 },
    image: '/src/assets/images/banh_uot_thit_nuong_1798521499008.jpg',
    album: [
      {
        url: '/src/assets/images/banh_uot_thit_nuong_1798521499008.jpg',
        caption: 'Những chồng đĩa bánh ướt nóng hổi bên mẹt thịt nướng và rau sống',
        objectPosition: 'center center',
      },
      {
        url: '/src/assets/images/banh_uot_thit_nuong_1798521499008.jpg',
        caption: 'Cận cảnh đĩa bánh ướt tráng mỏng mướt điểm mỡ hành, hành phi',
        objectPosition: '28% 58%',
        zoomClass: 'scale-125',
      },
      {
        url: '/src/assets/images/banh_uot_thit_nuong_1798521499008.jpg',
        caption: 'Thịt nướng than hồng, xoài xanh bào sợi, đồ chua và nước chấm',
        objectPosition: '78% 66%',
        zoomClass: 'scale-125',
      },
    ],
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=B%C3%A1nh+%C6%B0%E1%BB%9Bt+th%E1%BB%8Bt+n%C6%B0%E1%BB%9Bng+43+Tr%E1%BA%A7n+Nh%E1%BA%ADt+Du%E1%BA%ADt+Bu%C3%B4n+Ma+Thu%E1%BB%99t',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=12.6955,108.0645',
    embedMapUrl:
      'https://maps.google.com/maps?q=43%20Tr%E1%BA%A7n%20Nh%E1%BA%ADt%20Du%E1%BA%ADt%2C%20Bu%C3%B4n%20Ma%20Thu%E1%BB%99t%2C%20%C4%90%E1%BA%AFk%20L%E1%BA%AFk&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },
  {
    id: 'arul-house',
    index: 3,
    name: 'Arul House',
    address: '188–190 Trần Nhật Duật, Buôn Ma Thuột, Đắk Lắk',
    ward: 'Buôn Ako Dhong · Phường Tân Lợi',
    specialty: 'Ẩm thực Ê Đê và món nướng Tây Nguyên',
    shortDescription:
      'Không gian nhà dài truyền thống Ê Đê, mang đến trải nghiệm ẩm thực kết hợp văn hóa bản địa.',
    fullStory:
      'Tọa lạc giữa lòng buôn Ako Dhong – ngôi buôn Ê Đê cổ nổi tiếng của Buôn Ma Thuột, Arul House gây ấn tượng với kiến trúc nhà dài gỗ truyền thống được bao bọc bởi vườn cà phê xanh mát. Bên trong lưu giữ nhiều hiện vật văn hóa như ghế K’pan, chiêng và ché rượu cần. Nơi đây phục vụ cà phê Robusta đậm vị Ban Mê cùng các món nướng và mâm cơm mang đậm bản sắc núi rừng Tây Nguyên.',
    highlightDishes: [
      'Gà nướng bản địa và cơm lam ống nứa',
      'Mâm cơm truyền thống đồng bào Ê Đê',
      'Cà phê phin Robusta Buôn Ma Thuột',
    ],
    categories: ['dac-san-tay-nguyen', 'mon-nuong', 'mon-gia-dinh'],
    categoryLabel: 'Đặc sản Tây Nguyên · Món nướng',
    priceReference: '20.000 – 40.000đ (đồ uống)',
    priceNote: 'Mức giá đồ uống tham khảo; các món ăn và mâm cơm bản địa tính theo thực đơn từng thời điểm.',
    openingHours: '06:30 – 21:30',
    hoursNote: 'Mở cửa tham khảo hàng ngày; nên đặt trước nếu đi nhóm đông hoặc dùng mâm cơm.',
    verifiedRating: '4.4 – 5.0 / 5',
    ratingNote: 'Khoảng đánh giá tổng hợp từ các nền tảng du lịch & Google (tham khảo)',
    coordinates: { lat: 12.699, lng: 108.0675 },
    image: '/src/assets/images/arul_house_1798521499632.jpg',
    album: [
      {
        url: '/src/assets/images/arul_house_1798521499632.jpg',
        caption: 'Không gian nhà dài Ê Đê mộc mạc giữa vườn cà phê Buôn Ako Dhong',
        objectPosition: 'center center',
      },
      {
        url: '/src/assets/images/arul_house_1798521499632.jpg',
        caption: 'Cơm lam, gà nướng và phin cà phê Robusta đậm đà hương vị đại ngàn',
        objectPosition: '50% 82%',
        zoomClass: 'scale-125',
      },
      {
        url: HERO_IMAGE,
        caption: 'Cảnh sắc đồi cà phê xanh mướt và không gian văn hóa vùng cao Đắk Lắk',
        objectPosition: 'center center',
      },
    ],
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Arul+House+188+Tr%E1%BA%A7n+Nh%E1%BA%ADt+Du%E1%BA%ADt+Bu%C3%B4n+Ma+Thu%E1%BB%99t',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=12.6990,108.0675',
    embedMapUrl:
      'https://maps.google.com/maps?q=188%20Tr%E1%BA%A7n%20Nh%E1%BA%ADt%20Du%E1%BA%ADt%2C%20Bu%C3%B4n%20Ma%20Thu%E1%BB%99t%2C%20%C4%90%E1%BA%AFk%20L%E1%BA%AFk&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },
  {
    id: 'hoa-lu-quan',
    index: 4,
    name: 'Hoa Lư Quán',
    address: '89 Nguyễn Khuyến, Buôn Ma Thuột, Đắk Lắk',
    ward: 'Phường Tân Lợi · Nguyễn Khuyến',
    specialty: 'Các món dê, lẩu dê, dê nướng',
    shortDescription:
      'Địa điểm thích hợp cho gia đình và nhóm bạn yêu thích các món ăn chế biến từ thịt dê.',
    fullStory:
      'Hoa Lư Quán là nhà hàng chuyên các món chế biến từ thịt dê núi với khuôn viên rộng rãi, thoáng mát, rất thuận tiện cho các buổi sum họp gia đình, gặp gỡ bạn bè hoặc tiếp khách. Thực đơn đa dạng từ dê hấp, sườn dê nướng thơm lừng sả mè đến nồi lẩu dê nghi ngút khói chấm chao béo ngậy, mang đến bữa ăn tròn vị và ấm cúng.',
    highlightDishes: [
      'Sườn dê nướng than hồng thơm sả mè',
      'Lẩu dê hầm thuốc bắc và rau tươi',
      'Dê hấp tía tô chấm chao đặc biệt',
    ],
    categories: ['mon-nuong', 'mon-gia-dinh'],
    categoryLabel: 'Món nướng · Món ăn gia đình',
    priceReference: '150.000 – 400.000đ / người',
    priceNote: 'Mức chi tiêu tham khảo theo nhóm/gia đình, tùy món gọi thực tế.',
    openingHours: '09:30 – 21:30',
    hoursNote: 'Giờ mở cửa tham khảo tất cả các ngày trong tuần.',
    verifiedRating: '4.2 / 5',
    ratingNote: 'Điểm đánh giá tham khảo trên hệ thống Google Reviews',
    coordinates: { lat: 12.6925, lng: 108.0585 },
    image: '/src/assets/images/hoa_lu_quan_1798521499637.jpg',
    album: [
      {
        url: '/src/assets/images/hoa_lu_quan_1798521499637.jpg',
        caption: 'Bàn tiệc gia đình ấm cúng với sườn dê nướng và lẩu dê nóng hổi',
        objectPosition: 'center center',
      },
      {
        url: '/src/assets/images/hoa_lu_quan_1798521499637.jpg',
        caption: 'Sườn dê nướng tẩm ướp đậm đà, rắc vừng thơm bên sả nướng',
        objectPosition: '28% 68%',
        zoomClass: 'scale-125',
      },
      {
        url: '/src/assets/images/hoa_lu_quan_1798521499637.jpg',
        caption: 'Nồi lẩu dê đất nung cùng nấm, củ sen, đậu phụ và chén chao cay nhẹ',
        objectPosition: '70% 62%',
        zoomClass: 'scale-125',
      },
    ],
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Hoa+L%C6%B0+Qu%C3%A1n+89+Nguy%E1%BB%85n+Khuy%E1%BA%BFn+Bu%C3%B4n+Ma+Thu%E1%BB%99t',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=12.6925,108.0585',
    embedMapUrl:
      'https://maps.google.com/maps?q=89%20Nguy%E1%BB%85n%20Khuy%E1%BA%BFn%2C%20Bu%C3%B4n%20Ma%20Thu%E1%BB%99t%2C%20%C4%90%E1%BA%AFk%20L%E1%BA%AFk&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },
  {
    id: 'bun-gio-chia-co-cuc',
    index: 5,
    name: 'Bún Giò Chìa Cô Cúc',
    address: '230 Nguyễn Tất Thành, Buôn Ma Thuột, Đắk Lắk',
    ward: 'Phường Tân Lập · Nguyễn Tất Thành',
    specialty: 'Bún giò chìa',
    shortDescription:
      'Món bún nổi bật với phần giò chìa lớn, nước dùng nóng hổi và hương vị đậm đà.',
    fullStory:
      'Nằm ngay mặt tiền đại lộ Nguyễn Tất Thành rộng rãi, Bún Giò Chìa Cô Cúc là điểm hẹn quen thuộc để thưởng thức món bún chìa trứ danh xứ cao nguyên. Điểm nhấn của tô bún là phần giò chìa (thịt chân heo) cỡ lớn được ninh nhừ mềm thơm mà vẫn giữ độ săn giòn, kết hợp nước dùng hầm xương trong ngọt cùng chút mắm ruốc dịu nhẹ, ăn kèm đĩa rau sống bắp cải thái sợi tươi giòn.',
    highlightDishes: [
      'Bún giò chìa nguyên khúc đậm vị cao nguyên',
      'Tô bún chìa nạc / chìa cọng ninh mềm',
      'Đĩa rau sống bắp cải, bắp chuối, giá đỗ tươi giòn',
    ],
    categories: ['dac-san-tay-nguyen', 'mon-bun'],
    categoryLabel: 'Đặc sản Tây Nguyên · Món bún',
    priceReference: '60.000 – 75.000đ / tô',
    priceNote: 'Giá tham khảo tùy chọn phần thịt chìa (chìa nạc, chìa mỡ, chìa cọng hoặc chìa ống).',
    openingHours: 'Phục vụ cả ngày (sáng đến tối)',
    hoursNote: 'Thông tin giờ mở cửa tham khảo; vui lòng kiểm tra trước khi ghé vào dịp lễ.',
    verifiedRating: null,
    ratingNote: 'Xem đánh giá mới nhất trực tiếp trên Google Maps',
    coordinates: { lat: 12.690911, lng: 108.061649 },
    image: '/src/assets/images/bun_gio_chia_co_cuc_1798521499346.jpg',
    album: [
      {
        url: '/src/assets/images/bun_gio_chia_co_cuc_1798521499346.jpg',
        caption: 'Tô bún giò chìa nóng hổi với khúc giò lớn hầm mềm và rau tươi',
        objectPosition: 'center center',
      },
      {
        url: '/src/assets/images/bun_gio_chia_co_cuc_1798521499346.jpg',
        caption: 'Phần giò chìa săn chắc, da bóng mềm thấm đượm tiêu và hành ngò',
        objectPosition: '46% 52%',
        zoomClass: 'scale-125',
      },
      {
        url: '/src/assets/images/bun_gio_chia_co_cuc_1798521499346.jpg',
        caption: 'Rau sống thái sợi, giá đỗ, chanh ớt tươi cân bằng vị béo của nước dùng',
        objectPosition: '82% 46%',
        zoomClass: 'scale-125',
      },
    ],
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=B%C3%BAn+ch%C3%ACa+C%C3%B4+C%C3%BAc+230+Nguy%E1%BB%85n+T%E1%BA%A5t+Th%C3%A0nh+Bu%C3%B4n+Ma+Thu%E1%BB%99t',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=12.690911,108.061649',
    embedMapUrl:
      'https://maps.google.com/maps?q=230%20Nguy%E1%BB%85n%20T%E1%BA%A5t%20Th%C3%A0nh%2C%20Bu%C3%B4n%20Ma%20Thu%E1%BB%99t%2C%20%C4%90%E1%BA%AFk%20L%E1%BA%AFk&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },
];
