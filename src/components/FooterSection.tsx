import { CheckCircle2, Mail, MapPin, Send } from 'lucide-react';
import { type FormEvent, useState } from 'react';

/**
 * Phần liên hệ & chân trang website.
 * Bao gồm: tên website, lời cảm ơn, địa chỉ Đắk Lắk, email mẫu có thể thay đổi,
 * biểu mẫu góp ý có kiểm tra dữ liệu và liên kết mạng xã hội.
 */
export function FooterSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name.trim()) {
      setError('Vui lòng nhập họ tên của bạn.');
      return;
    }
    if (!emailPattern.test(trimmedEmail)) {
      setError('Vui lòng nhập địa chỉ email hợp lệ.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Nội dung góp ý cần tối thiểu 10 ký tự.');
      return;
    }

    setError('');
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  const socialLinks = [
    { label: 'Facebook', href: 'https://www.facebook.com/' },
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'TikTok', href: 'https://www.tiktok.com/' },
    { label: 'YouTube', href: 'https://www.youtube.com/' },
  ];

  return (
    <footer id="lien-he" className="bg-[#231914] text-[#F3EFE9]">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Cột thông tin giới thiệu & lời cảm ơn */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2.5">
              <svg
                width="28"
                height="28"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M4 13L10.5 6L16 11.5L21 7L28 13"
                  stroke="#D4A64C"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M8 16H22V21C22 24.3137 19.3137 27 16 27H14C10.6863 27 8 24.3137 8 21V16Z"
                  fill="#FCFBF8"
                />
                <path
                  d="M22 17.5H24C25.6569 17.5 27 18.8431 27 20.5C27 22.1569 25.6569 23.5 24 23.5H22"
                  stroke="#FCFBF8"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <span className="font-display text-2xl font-bold text-[#FCFBF8]">
                Khám Phá Ẩm Thực Đắk Lắk
              </span>
            </div>

            <p className="mt-3 text-sm font-medium text-[#E5C178]">
              Hương vị đại ngàn – Ăn ngon, nhớ mãi Ban Mê.
            </p>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#E5DDD2]/85">
              Cảm ơn bạn đã ghé thăm cẩm nang ẩm thực Đắk Lắk. Chúc bạn có những trải nghiệm thật
              ngon miệng và đáng nhớ giữa vùng đất bazan đầy nắng gió Tây Nguyên.
            </p>

            <div className="mt-7 space-y-3 text-sm text-[#E5DDD2]">
              <p className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#D4A64C]" aria-hidden="true" />
                <span>Đắk Lắk, Việt Nam</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#D4A64C]" aria-hidden="true" />
                <a
                  href="mailto:lienhe@amthucdaklak.vn"
                  className="underline decoration-[#D4A64C]/60 underline-offset-4 transition-colors hover:text-white"
                >
                  lienhe@amthucdaklak.vn
                </a>
                <span className="text-xs text-[#C8B9A6]">(email mẫu)</span>
              </p>
            </div>

            {/* Liên kết mạng xã hội */}
            <div className="mt-8">
              <p className="text-xs font-semibold tracking-wider text-[#C8B9A6] uppercase">
                Kết nối với chúng tôi
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                {socialLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center rounded-lg border border-[#4A3A30] px-4 text-xs font-medium text-[#F3EFE9] transition-colors hover:border-[#D4A64C] hover:text-[#E5C178]"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Cột biểu mẫu góp ý quán ăn / cập nhật thông tin */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[#3E2E25] bg-[#2C201A] p-6 sm:p-7">
              <h3 className="font-display text-xl font-bold text-[#FCFBF8]">
                Gửi góp ý hoặc đề xuất quán ngon
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#C8B9A6]">
                Nếu bạn phát hiện giờ mở cửa hoặc mức giá đã thay đổi, hãy gửi phản hồi để cẩm nang
                luôn chính xác hơn.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-xl border border-[#2D5236] bg-[#1F3B26]/50 p-5 text-[#FCFBF8]">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#86C996]" />
                    <div>
                      <p className="text-sm font-semibold">Đã ghi nhận lời nhắn của bạn!</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#E5DDD2]/90">
                        Cảm ơn bạn đã chia sẻ thông tin về ẩm thực Đắk Lắk. Đây là biểu mẫu minh họa
                        trực tiếp trên trình duyệt.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="mt-3 cursor-pointer text-xs font-semibold text-[#E5C178] underline underline-offset-4 hover:text-white"
                      >
                        Gửi thêm góp ý khác
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-medium text-[#E5DDD2]"
                      >
                        Họ và tên
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ví dụ: Nguyễn Minh Anh"
                        className="w-full rounded-lg border border-[#4A3A30] bg-[#231914] px-3.5 py-2.5 text-sm text-[#FCFBF8] placeholder:text-[#8E7C70] focus:border-[#D4A64C] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-medium text-[#E5DDD2]"
                      >
                        Email liên hệ
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="ban@example.com"
                        className="w-full rounded-lg border border-[#4A3A30] bg-[#231914] px-3.5 py-2.5 text-sm text-[#FCFBF8] placeholder:text-[#8E7C70] focus:border-[#D4A64C] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-medium text-[#E5DDD2]"
                    >
                      Nội dung chia sẻ
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Chia sẻ trải nghiệm quán ăn hoặc cập nhật giờ mở cửa..."
                      className="w-full resize-none rounded-lg border border-[#4A3A30] bg-[#231914] px-3.5 py-2.5 text-sm text-[#FCFBF8] placeholder:text-[#8E7C70] focus:border-[#D4A64C] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-[#F2B8B5]">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#B5842A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9C7020] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A64C]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Gửi lời nhắn</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Dòng bản quyền & điều hướng phụ */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#3E2E25] pt-8 text-xs text-[#C8B9A6] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Khám Phá Ẩm Thực Đắk Lắk. Đắk Lắk, Việt Nam.</p>
          <p className="text-[#A89688]">
            Thông tin giá &amp; giờ mở cửa mang tính tham khảo, vui lòng kiểm tra trước khi ghé quán.
          </p>
        </div>
      </div>
    </footer>
  );
}
