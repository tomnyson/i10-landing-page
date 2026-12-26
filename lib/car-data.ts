import type { FaqItem, CarPhoto, SpecItem } from "@/lib/car-types"

/** Single source of truth for contact details: every CTA and schema reads from here. */
const PHONE = "0349728472"

export const CONTACT = {
  phone: PHONE,
  phoneDisplay: PHONE.replace(/^(\d{4})(\d{3})(\d{3})$/, "$1.$2.$3"),
  telHref: `tel:${PHONE}`,
  zaloHref: `https://zalo.me/${PHONE}`,
  email: "tabletkindfire@gmail.com",
  street: "34 Tây Sơn",
  city: "Buôn Ma Thuột",
  region: "Đắk Lắk",
  hours: "Thứ 2 – Chủ nhật, 8:00 – 18:00",
} as const

export const CAR = {
  name: "Hyundai Grand i10 2020",
  priceVnd: 270_000_000,
  priceLabel: "270 triệu",
  oldPriceLabel: "320 triệu",
  depositLabel: "10 triệu",
  odometerKm: 60_000,
  odometerLabel: "60.000 km",
} as const

export const SITE_URL = "https://hyundai-i10-sales.vercel.app"

export const CAR_PHOTOS: readonly CarPhoto[] = [
  {
    id: "phiasau",
    title: "Phía sau",
    description: "Đuôi xe gọn, bản 1.2",
    width: 1050,
    height: 1400,
  },
  {
    id: "ghesau",
    title: "Hàng ghế sau",
    description: "Ghế bọc màu da bò phối đỏ",
    width: 1050,
    height: 1400,
  },
  {
    id: "hongxe",
    title: "Bên hông",
    description: "Sơn vàng cát, mâm hợp kim",
    width: 1050,
    height: 1400,
  },
  {
    id: "phiatruoc",
    title: "Phía trước",
    description: "Đầu xe, lưới tản nhiệt và cụm đèn",
    width: 1050,
    height: 1400,
  },
  {
    id: "trongxe",
    title: "Khoang lái",
    description: "Số tự động, màn hình giải trí",
    width: 1400,
    height: 1050,
    objectPosition: "38% 50%",
  },
  {
    id: "volang",
    title: "Vô lăng & ODO",
    description: "Đồng hồ chụp thực tế, khoảng 60.000 km",
    width: 1050,
    height: 1400,
  },
]

export const SPECS: readonly SpecItem[] = [
  { label: "Dòng xe", value: "Hyundai Grand i10" },
  { label: "Năm sản xuất", value: "2020" },
  { label: "Số km đã đi", value: CAR.odometerLabel },
  { label: "Hộp số", value: "Số tự động" },
  { label: "Động cơ", value: "1.2L Kappa" },
  { label: "Nhiên liệu", value: "Xăng" },
  { label: "Màu ngoại thất", value: "Vàng nâu" },
  { label: "Màu nội thất", value: "Vàng da bò" },
  {
    label: "Tình trạng pháp lý",
    value: "Sẵn sàng sang tên, không tranh chấp, không phạt nguội",
  },
]

export const FAQS: readonly FaqItem[] = [
  { question: "Xe này có còn bảo hành không?", answer: "Xe đã hết bảo hành." },
  {
    question: "Tại sao giá rẻ hơn thị trường?",
    answer: "Cá nhân bán trực tiếp, không qua môi giới hay đại lý.",
  },
  {
    question: "Có thể trả góp không? Lãi suất bao nhiêu?",
    answer: "Có thể vay trả góp. Bạn liên hệ ngân hàng gần nhất để biết lãi suất cụ thể.",
  },
  {
    question: "Xe có bị tai nạn hay ngập nước không?",
    answer:
      "Cam kết 100% xe không tai nạn, không ngập nước. Chúng tôi có báo cáo kiểm định từ trung tâm uy tín và chịu trách nhiệm pháp lý về thông tin này.",
  },
  {
    question: "Số km trên đồng hồ có chính xác không?",
    answer: `ODO hiển thị khoảng ${CAR.odometerLabel} là số thật 100%. Xe có sổ bảo dưỡng đầy đủ tại đại lý chính hãng, có thể kiểm tra lịch sử bảo dưỡng.`,
  },
  {
    question: "Giấy tờ xe có đầy đủ không?",
    answer:
      "Đầy đủ: giấy đăng ký, chứng nhận kiểm định, bảo hiểm, sổ bảo dưỡng. Hỗ trợ sang tên trong ngày, không phát sinh chi phí ẩn.",
  },
  {
    question: "Cách thức mua xe?",
    answer: "Làm việc trực tiếp tại phòng công chứng, sang tên và rút hồ sơ.",
  },
]
