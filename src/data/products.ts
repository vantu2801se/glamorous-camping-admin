import type { Product, ProductFlag, Spec } from "../types";

type RawProduct = [
  slug: string,
  name: string,
  categorySlug: string,
  brand: string,
  price: number,
  compareAtPrice: number | null,
  shortDescription: string,
  stock: number,
  rating: number,
  reviewCount: number,
  flags: ProductFlag[],
  createdAt: string
];

const SPECS_BY_CATEGORY: Record<string, Spec[]> = {
  "leu-trai": [
    { label: "Sức chứa", value: "2 - 4 người" },
    { label: "Chất liệu vải", value: "Polyester phủ chống thấm" },
    { label: "Trọng lượng", value: "2.5 - 5 kg" },
    { label: "Khả năng chống nước", value: "3000mm - 4000mm" },
  ],
  "tui-ngu-dem-ngu": [
    { label: "Giới hạn nhiệt độ", value: "0°C - 15°C" },
    { label: "Chất liệu", value: "Cotton / sợi tổng hợp giữ nhiệt" },
    { label: "Trọng lượng", value: "0.8 - 2 kg" },
    { label: "Kích thước gấp gọn", value: "25 x 40 cm" },
  ],
  "ban-ghe-da-ngoai": [
    { label: "Tải trọng", value: "100 - 150 kg" },
    { label: "Chất liệu khung", value: "Hợp kim nhôm / thép" },
    { label: "Trọng lượng", value: "2 - 6 kg" },
    { label: "Kích thước gấp gọn", value: "Gọn trong túi kèm theo" },
  ],
  "bep-dung-cu-nau-an": [
    { label: "Loại nhiên liệu", value: "Gas / cồn / củi" },
    { label: "Công suất", value: "1800 - 3500W" },
    { label: "Chất liệu", value: "Hợp kim nhôm / thép không gỉ" },
    { label: "Trọng lượng", value: "0.3 - 3 kg" },
  ],
  "den-chieu-sang": [
    { label: "Nguồn sáng", value: "LED cao cấp" },
    { label: "Thời gian chiếu sáng", value: "8 - 100 giờ" },
    { label: "Nguồn điện", value: "Pin sạc / pin AAA" },
    { label: "Trọng lượng", value: "50 - 400 g" },
  ],
  "balo-tui-chong-nuoc": [
    { label: "Dung tích", value: "15 - 40 lít" },
    { label: "Chất liệu", value: "Vải bố / Cordura chống nước" },
    { label: "Chống nước", value: "Có" },
    { label: "Trọng lượng", value: "0.4 - 1.5 kg" },
  ],
  "thung-da-binh-giu-nhiet": [
    { label: "Dung tích", value: "1.2 - 56 lít" },
    { label: "Thời gian giữ nhiệt", value: "24 - 120 giờ" },
    { label: "Chất liệu", value: "Nhựa PE / thép không gỉ" },
    { label: "Trọng lượng", value: "0.3 - 4 kg" },
  ],
  "phu-kien-cam-trai": [
    { label: "Chất liệu", value: "Đa dạng theo sản phẩm" },
    { label: "Trọng lượng", value: "Nhẹ, dễ mang theo" },
    { label: "Xuất xứ", value: "Chính hãng nhập khẩu" },
    { label: "Bảo hành", value: "6 - 12 tháng" },
  ],
};

const RAW_PRODUCTS: RawProduct[] = [
  // Lều Trại
  ["leu-naturehike-2-nguoi", "Lều cắm trại Naturehike 2 người chống nước", "leu-trai", "Naturehike", 1290000, 1590000, "Lều 2 người nhẹ, dựng nhanh, chống nước tốt cho chuyến trekking cuối tuần.", 24, 4.7, 128, ["featured", "flash"], "2026-01-12"],
  ["leu-naturehike-3-nguoi", "Lều cắm trại Naturehike 3 người 2 lớp", "leu-trai", "Naturehike", 1590000, null, "Lều 3 người 2 lớp thoáng khí, phù hợp cắm trại gia đình nhỏ.", 18, 4.6, 76, ["new"], "2026-05-02"],
  ["leu-snowline-popup-family-4", "Lều Pop Up gia đình Snowline 4 người", "leu-trai", "Snowline", 3450000, 3990000, "Lều bung tự động trong 10 giây, không gian rộng rãi cho cả gia đình.", 12, 4.8, 54, ["featured"], "2026-02-20"],
  ["leu-snowline-saturn-2room", "Lều hình ống Snowline Saturn 2 phòng", "leu-trai", "Snowline", 5890000, null, "Lều 2 phòng ngủ riêng biệt, tiêu chuẩn glamping cao cấp.", 6, 4.9, 21, ["new", "featured"], "2026-06-18"],
  ["leu-coleman-4-nguoi", "Lều cắm trại Coleman 4 người", "leu-trai", "Coleman", 2790000, 3190000, "Thương hiệu Mỹ nổi tiếng, khung sợi thuỷ tinh chắc chắn, chống mưa tốt.", 15, 4.7, 92, ["flash"], "2026-03-05"],
  ["leu-naturehike-cloudup-1", "Lều siêu nhẹ Naturehike Cloud Up 1 người", "leu-trai", "Naturehike", 1890000, null, "Chỉ nặng hơn 1kg, lý tưởng cho leo núi và trekking đường dài một mình.", 20, 4.6, 40, [], "2026-04-11"],

  // Túi ngủ & đệm ngủ
  ["tui-ngu-ryder-d1005", "Túi ngủ mùa đông 2 lớp Ryder D1005", "tui-ngu-dem-ngu", "Ryder", 590000, 690000, "Túi ngủ 2 lớp giữ ấm tốt cho mùa đông, dễ vệ sinh.", 30, 4.5, 64, ["flash"], "2026-01-25"],
  ["tui-ngu-gothiar-lw180", "Túi ngủ siêu nhẹ Gothiar LW180", "tui-ngu-dem-ngu", "Gothiar", 780000, null, "Trọng lượng siêu nhẹ, gọn nhẹ trong balo trekking.", 22, 4.6, 33, ["new"], "2026-06-01"],
  ["tui-ngu-snowline-softwarm-400", "Túi ngủ Snowline Soft Warm 400", "tui-ngu-dem-ngu", "Snowline", 1450000, 1690000, "Giữ nhiệt tốt tới 0°C, chất liệu cao cấp êm ái.", 14, 4.8, 47, ["featured"], "2026-02-14"],
  ["tui-ngu-naturehike-hood", "Túi ngủ có mũ trùm Naturehike", "tui-ngu-dem-ngu", "Naturehike", 650000, null, "Thiết kế mũ trùm giữ ấm vùng đầu, phù hợp cắm trại đêm lạnh.", 26, 4.4, 58, [], "2026-03-19"],
  ["dem-hoi-coleman-2-nguoi", "Đệm hơi Coleman 2 người", "tui-ngu-dem-ngu", "Coleman", 990000, 1190000, "Đệm hơi êm ái cho 2 người, bơm nhanh, gọn nhẹ khi xếp.", 10, 4.5, 29, ["flash"], "2026-05-22"],
  ["tui-ngu-coleman-c25", "Túi ngủ Coleman C25", "tui-ngu-dem-ngu", "Coleman", 890000, null, "Túi ngủ dạng phong bì tiện dụng, thoải mái cho các chuyến cắm trại ngắn ngày.", 19, 4.3, 22, [], "2026-04-02"],

  // Bàn ghế dã ngoại
  ["ghe-snowline-comfort-relax-m", "Ghế gấp thư giãn Snowline Comfort Relax M", "ban-ghe-da-ngoai", "Snowline", 1290000, 1490000, "Ghế lưng tựa thấp êm ái, gấp gọn mang theo dễ dàng.", 16, 4.7, 41, ["featured"], "2026-01-30"],
  ["ghe-coleman-resort-asia", "Ghế xếp dã ngoại Coleman Resort Asia", "ban-ghe-da-ngoai", "Coleman", 750000, null, "Khung thép chắc chắn, có túi đựng ly tiện lợi.", 25, 4.5, 63, [], "2026-02-08"],
  ["ban-snowline-easy-3", "Bàn gấp dã ngoại Snowline Easy 3", "ban-ghe-da-ngoai", "Snowline", 1690000, 1990000, "Mặt bàn 3 tấm gấp gọn, chắc chắn, đủ chỗ cho cả nhóm.", 9, 4.8, 30, ["flash", "new"], "2026-06-25"],
  ["ghe-du-snowline-relax-swing", "Ghế đu thư giãn Snowline Relax Swing", "ban-ghe-da-ngoai", "Snowline", 2190000, null, "Trải nghiệm đung đưa thư giãn ngay tại campsite.", 7, 4.9, 18, ["new"], "2026-07-05"],
  ["giuong-snowline-camping-cot", "Giường cắm trại Snowline Camping Cot", "ban-ghe-da-ngoai", "Snowline", 2890000, 3290000, "Giường xếp cách mặt đất, ngủ êm ái như ở nhà.", 8, 4.7, 25, ["featured"], "2026-03-12"],
  ["ban-snowline-cube-family-l6", "Bàn gấp gia đình Snowline Cube Family L6", "ban-ghe-da-ngoai", "Snowline", 3190000, null, "Bàn cỡ lớn cho cả gia đình, thiết kế module linh hoạt.", 5, 4.8, 14, [], "2026-04-28"],

  // Bếp & dụng cụ nấu ăn
  ["bep-campingmoon-xd3f", "Bếp gas dã ngoại Campingmoon XD-3F", "bep-dung-cu-nau-an", "Campingmoon", 990000, 1190000, "Bếp gas gấp gọn công suất lớn, phù hợp nấu ăn nhóm đông.", 13, 4.6, 37, ["flash"], "2026-01-18"],
  ["bep-snowline-plate-stove-ii", "Bếp ga gấp gọn Snowline Plate Stove II", "bep-dung-cu-nau-an", "Snowline", 1390000, null, "Thiết kế mỏng gọn, dễ mang theo trong balo.", 11, 4.5, 20, ["new"], "2026-06-10"],
  ["bep-nuong-campingmoon-mt3l", "Bếp nướng dã ngoại Campingmoon MT-3L", "bep-dung-cu-nau-an", "Campingmoon", 1890000, 2190000, "Bếp nướng đa năng, gấp gọn, lý tưởng cho tiệc BBQ ngoài trời.", 10, 4.7, 42, ["featured"], "2026-02-27"],
  ["bep-maxsun-latte", "Bếp gas mini Maxsun Latte", "bep-dung-cu-nau-an", "Maxsun", 590000, null, "Bếp mini màu sắc thời trang, tiện lợi cho 1-2 người.", 22, 4.4, 31, [], "2026-03-30"],
  ["bep-biolite-wood-campstove", "Bếp đa năng BioLite Wood Burning CampStove", "bep-dung-cu-nau-an", "BioLite", 3290000, 3790000, "Đốt bằng củi khô, tích hợp sạc pin dự phòng qua nhiệt.", 4, 4.9, 12, ["new", "featured"], "2026-07-15"],
  ["bep-nuong-coleman-cool-spider", "Bếp nướng Coleman Cool Spider PRO/L", "bep-dung-cu-nau-an", "Coleman", 2190000, null, "Bếp nướng gọn nhẹ, mặt nướng chống dính dễ vệ sinh.", 9, 4.6, 27, [], "2026-05-08"],

  // Đèn & chiếu sáng
  ["den-naturehike-camp-lamp", "Đèn treo lều chống nước Naturehike Camp Lamp", "den-chieu-sang", "Naturehike", 350000, 420000, "Đèn treo lều nhỏ gọn, chống nước, ánh sáng dịu mắt.", 40, 4.5, 88, ["flash"], "2026-01-08"],
  ["den-barebones-beacon", "Đèn cắm trại Barebones Beacon Hanging Light", "den-chieu-sang", "Barebones", 1290000, null, "Thiết kế cổ điển, ánh sáng ấm áp cho không gian campsite.", 8, 4.8, 22, ["featured"], "2026-02-16"],
  ["den-barebones-edison-mini", "Đèn cắm trại mini Barebones Edison Mini Lantern", "den-chieu-sang", "Barebones", 890000, 990000, "Kiểu dáng vintage, nhỏ gọn, trang trí góc trại thêm lãng mạn.", 12, 4.7, 35, ["new"], "2026-06-05"],
  ["den-day-led-naturehike", "Đèn dây LED trang trí lều trại Naturehike", "den-chieu-sang", "Naturehike", 190000, null, "Dây đèn LED trang trí, tạo không khí ấm cúng về đêm.", 55, 4.4, 60, [], "2026-04-20"],
  ["den-barebones-railroad", "Đèn dã ngoại cổ điển Barebones Vintage Railroad Lantern", "den-chieu-sang", "Barebones", 1590000, 1790000, "Phong cách retro độc đáo, chất liệu kim loại bền bỉ.", 6, 4.9, 15, ["featured"], "2026-03-02"],
  ["den-naturehike-headlamp-500lm", "Đèn pin đội đầu Naturehike 500lm", "den-chieu-sang", "Naturehike", 450000, null, "Độ sáng mạnh 500lm, pin sạc tiện lợi, rảnh tay khi di chuyển đêm.", 30, 4.6, 70, ["new"], "2026-07-01"],

  // Balo & túi chống nước
  ["balo-topo-rover-pack-classic", "Balo du lịch Topo Designs Rover Pack Classic 20L", "balo-tui-chong-nuoc", "Topo Designs", 2390000, 2690000, "Thiết kế cổ điển, chất liệu bền bỉ, phù hợp mọi chuyến đi.", 10, 4.8, 44, ["featured"], "2026-02-11"],
  ["balo-senterlan-volume-s2321", "Balo leo núi 20L Senterlan Volume S2321", "balo-tui-chong-nuoc", "Senterlan", 890000, null, "Nhẹ, nhiều ngăn tiện dụng cho các chuyến trekking ngắn ngày.", 20, 4.5, 38, [], "2026-01-22"],
  ["balo-coleman-walker-33l", "Ba lô 33L Coleman Walker Herringbone Asia", "balo-tui-chong-nuoc", "Coleman", 1490000, 1690000, "Dung tích lớn, nhiều ngăn chia đồ khoa học.", 14, 4.6, 29, ["flash"], "2026-05-15"],
  ["balo-naturehike-foldable-18l", "Balo gấp gọn chống nước Naturehike 18L", "balo-tui-chong-nuoc", "Naturehike", 550000, null, "Gấp gọn trong túi nhỏ, chống nước tốt, tiện mang theo dự phòng.", 35, 4.4, 52, ["new"], "2026-06-28"],
  ["balo-senterlan-adventure-40l", "Balo du lịch Senterlan Adventure 40L", "balo-tui-chong-nuoc", "Senterlan", 1190000, 1390000, "Khung nâng đỡ lưng thoáng khí, phù hợp trekking nhiều ngày.", 11, 4.7, 33, [], "2026-03-24"],
  ["balo-thule-enroute-escort", "Balo du lịch Thule EnRoute Escort 17\"", "balo-tui-chong-nuoc", "Thule", 2890000, null, "Thương hiệu Thụy Điển cao cấp, bảo vệ laptop tối ưu.", 7, 4.9, 19, ["featured"], "2026-04-06"],

  // Thùng đá & bình giữ nhiệt
  ["thung-da-coleman-26l", "Thùng đá giữ nhiệt tay kéo Coleman 26L", "thung-da-binh-giu-nhiet", "Coleman", 1890000, 2190000, "Tay kéo tiện lợi, giữ lạnh bền bỉ suốt chuyến đi.", 12, 4.7, 46, ["flash"], "2026-01-15"],
  ["thung-da-coleman-performance-56l", "Thùng đá tay kéo Coleman Performance Wheeled 56L", "thung-da-binh-giu-nhiet", "Coleman", 3690000, null, "Dung tích lớn cho nhóm đông, bánh xe di chuyển dễ dàng.", 6, 4.8, 21, ["featured"], "2026-02-23"],
  ["thung-da-igloo-trailmate-24l", "Thùng đá giữ nhiệt Igloo Trailmate 24L", "thung-da-binh-giu-nhiet", "Igloo", 2190000, 2490000, "Thương hiệu Mỹ uy tín, giữ lạnh lên tới 3 ngày.", 8, 4.6, 24, ["new"], "2026-06-14"],
  ["binh-nuoc-hydroflask-32oz", "Bình nước giữ nhiệt Hydro Flask Wide 32oz", "thung-da-binh-giu-nhiet", "Hydro Flask", 990000, null, "Giữ lạnh 24h, giữ nóng 12h, chất liệu thép không gỉ cao cấp.", 25, 4.9, 90, ["featured"], "2026-03-08"],
  ["thung-da-naturehike-glamping", "Thùng đá giữ nhiệt Naturehike Glamping", "thung-da-binh-giu-nhiet", "Naturehike", 1490000, 1690000, "Thiết kế glamping sang trọng, gọn nhẹ dễ mang theo.", 15, 4.5, 28, [], "2026-05-19"],
  ["thung-da-igloo-latitude-57l", "Thùng đá có bánh xe Igloo Latitude 57L", "thung-da-binh-giu-nhiet", "Igloo", 3290000, null, "Bánh xe địa hình, phù hợp cắm trại dài ngày cho nhóm lớn.", 5, 4.7, 16, ["new"], "2026-07-10"],

  // Phụ kiện cắm trại
  ["loc-nuoc-sawyer-mini", "Lọc nước dã ngoại Sawyer Mini Water Filter", "phu-kien-cam-trai", "Sawyer", 490000, 590000, "Lọc sạch vi khuẩn, ký sinh trùng, thiết yếu cho trekking đường dài.", 40, 4.8, 112, ["flash", "featured"], "2026-01-05"],
  ["tham-da-ngoai-camel", "Thảm dã ngoại chống ẩm Camel", "phu-kien-cam-trai", "Camel", 290000, null, "Thảm gấp gọn, chống ẩm tốt, trải picnic hoặc lót sàn lều.", 45, 4.4, 66, [], "2026-02-19"],
  ["vong-naturehike-sieu-nhe", "Võng dã ngoại siêu nhẹ Naturehike", "phu-kien-cam-trai", "Naturehike", 390000, 450000, "Gấp gọn trong lòng bàn tay, chịu tải tốt, thư giãn giữa rừng.", 30, 4.6, 58, ["new"], "2026-06-20"],
  ["can-nuoc-ryder-15l", "Can nước gấp gọn Ryder 15L", "phu-kien-cam-trai", "Ryder", 250000, null, "Can nước mềm gấp gọn, tiện lợi trữ nước sinh hoạt khi cắm trại.", 50, 4.3, 40, [], "2026-04-14"],
  ["tam-chan-gio-naturehike", "Tấm chắn gió 10 khúc Naturehike", "phu-kien-cam-trai", "Naturehike", 350000, 420000, "Bảo vệ ngọn lửa bếp ga khỏi gió, nấu ăn hiệu quả hơn.", 28, 4.5, 34, [], "2026-03-27"],
  ["quat-den-naturehike", "Quạt kèm đèn lều đa năng Naturehike", "phu-kien-cam-trai", "Naturehike", 590000, 690000, "Tích hợp quạt và đèn LED, sạc pin tiện dụng cho đêm hè.", 18, 4.5, 27, ["new"], "2026-07-20"],
];

function buildProduct(raw: RawProduct): Product {
  const [
    slug,
    name,
    categorySlug,
    brand,
    price,
    compareAtPrice,
    shortDescription,
    stock,
    rating,
    reviewCount,
    flags,
    createdAt,
  ] = raw;

  return {
    id: slug,
    slug,
    name,
    categorySlug,
    brand,
    price,
    compareAtPrice: compareAtPrice ?? undefined,
    image: `https://picsum.photos/seed/${slug}/480/360`,
    shortDescription,
    description: `${shortDescription} Sản phẩm chính hãng ${brand}, được Glamorous Camping tuyển chọn kỹ lưỡng để đồng hành cùng mọi chuyến cắm trại và glamping của bạn.`,
    specs: SPECS_BY_CATEGORY[categorySlug] ?? [],
    rating,
    reviewCount,
    stock,
    flags,
    createdAt,
  };
}

export const products: Product[] = RAW_PRODUCTS.map(buildProduct);
