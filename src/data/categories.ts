import type { Category } from "../types";

const img = (seed: string) => `https://picsum.photos/seed/${seed}/400/300`;

export const categories: Category[] = [
  {
    id: "cat-leu-trai",
    slug: "leu-trai",
    name: "Lều Trại",
    shortName: "Lều Trại",
    image: img("leu-trai"),
    description:
      "Lều cắm trại và lều glamping đủ kích cỡ, chống nước, dựng nhanh cho mọi chuyến đi.",
  },
  {
    id: "cat-tui-ngu-dem-ngu",
    slug: "tui-ngu-dem-ngu",
    name: "Túi Ngủ & Đệm Ngủ",
    shortName: "Túi Ngủ",
    image: img("tui-ngu-dem-ngu"),
    description: "Túi ngủ giữ nhiệt, đệm hơi êm ái cho giấc ngủ ngon giữa thiên nhiên.",
  },
  {
    id: "cat-ban-ghe-da-ngoai",
    slug: "ban-ghe-da-ngoai",
    name: "Bàn Ghế Dã Ngoại",
    shortName: "Bàn Ghế",
    image: img("ban-ghe-da-ngoai"),
    description: "Bàn ghế gấp gọn, giường cắm trại tiện lợi, dễ mang theo.",
  },
  {
    id: "cat-bep-dung-cu-nau-an",
    slug: "bep-dung-cu-nau-an",
    name: "Bếp & Dụng Cụ Nấu Ăn",
    shortName: "Bếp Nấu",
    image: img("bep-dung-cu-nau-an"),
    description: "Bếp ga, bếp củi, bếp nướng dã ngoại cho bữa ăn ấm cúng ngoài trời.",
  },
  {
    id: "cat-den-chieu-sang",
    slug: "den-chieu-sang",
    name: "Đèn & Chiếu Sáng",
    shortName: "Đèn",
    image: img("den-chieu-sang"),
    description: "Đèn lều, đèn pin, đèn treo trang trí thắp sáng đêm cắm trại.",
  },
  {
    id: "cat-balo-tui-chong-nuoc",
    slug: "balo-tui-chong-nuoc",
    name: "Balo & Túi Chống Nước",
    shortName: "Balo",
    image: img("balo-tui-chong-nuoc"),
    description: "Balo du lịch, balo leo núi bền bỉ, chống nước cho hành trình dài.",
  },
  {
    id: "cat-thung-da-binh-giu-nhiet",
    slug: "thung-da-binh-giu-nhiet",
    name: "Thùng Đá & Bình Giữ Nhiệt",
    shortName: "Thùng Đá",
    image: img("thung-da-binh-giu-nhiet"),
    description: "Thùng đá, bình giữ nhiệt bảo quản đồ ăn thức uống luôn tươi ngon.",
  },
  {
    id: "cat-phu-kien-cam-trai",
    slug: "phu-kien-cam-trai",
    name: "Phụ Kiện Cắm Trại",
    shortName: "Phụ Kiện",
    image: img("phu-kien-cam-trai"),
    description: "Lọc nước, võng, thảm, phụ kiện nhỏ gọn không thể thiếu khi đi cắm trại.",
  },
];
