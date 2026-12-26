import { CAR, CONTACT, FAQS, SITE_URL } from "@/lib/car-data"

export function StructuredData() {
  const carListingSchema = {
    "@context": "https://schema.org",
    "@type": "Car",
    "name": "Hyundai Grand i10 2020 Màu Vàng Cát",
    "brand": {
      "@type": "Brand",
      "name": "Hyundai"
    },
    "model": "Grand i10",
    "vehicleModelDate": "2020",
    "color": "Vàng cát",
    "mileageFromOdometer": {
      "@type": "QuantitativeValue",
      "value": CAR.odometerKm,
      "unitCode": "KMT"
    },
    "vehicleCondition": "UsedVehicleCondition",
    "offers": {
      "@type": "Offer",
      "price": CAR.priceVnd,
      "priceCurrency": "VND",
      "availability": "InStock",
      "seller": {
        "@type": "AutoDealer",
        "name": "Hyundai Grand i10 Sales",
        "telephone": CONTACT.phone,
        "address": {
          "@type": "PostalAddress",
          "streetAddress": CONTACT.street,
          "addressLocality": "Buôn Ma Thuột",
          "addressRegion": "Đắk Lắk",
          "addressCountry": "VN"
        }
      }
    },
    "image": ["phiatruoc", "hongxe", "phiasau"].map(
      id => `${SITE_URL}/car/${id}-lg.webp`
    ),
    "description": `Hyundai Grand i10 2020 màu vàng cát, ODO ${CAR.odometerLabel} thật 100%, bảo hành 12 tháng, giá chỉ 270 triệu - rẻ nhất thị trường.`
  }

  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "AutoDealer",
    "name": "Hyundai Grand i10 Sales",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": CONTACT.street,
      "addressLocality": "Buôn Ma Thuột",
      "addressRegion": "Đắk Lắk",
      "postalCode": "630000",
      "addressCountry": "VN"
    },
    "telephone": CONTACT.phone,
    "url": "https://hyundai-i10-sales.vercel.app",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday", 
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        "opens": "08:00",
        "closes": "18:00"
      }
    ],
    "priceRange": "200,000,000 - 500,000,000 VND",
    "description": "Chuyên mua bán xe Hyundai cũ chất lượng cao, giá tốt nhất thị trường. Cam kết ODO thật, bảo hành dài hạn."
  }

  const reviewSchema = {
    "@context": "https://schema.org",
    "@type": "Review",
    "itemReviewed": {
      "@type": "Car",
      "name": "Hyundai Grand i10 2020"
    },
    "reviewRating": {
      "@type": "Rating",
      "ratingValue": 5,
      "bestRating": 5
    },
    "author": {
      "@type": "Person",
      "name": "Anh Minh - Q.7"
    },
    "reviewBody": "Mua xe tháng 3, đến giờ chạy 15k km không có vấn đề gì. Máy êm, tiết kiệm xăng thật sự!"
  }

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQS.map(({ question, answer }) => ({
      "@type": "Question",
      "name": question,
      "acceptedAnswer": { "@type": "Answer", "text": answer }
    }))
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(carListingSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  )
}
