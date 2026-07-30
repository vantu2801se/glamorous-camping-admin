import type { BlogPost } from "../types";

const img = (seed: string) => `https://picsum.photos/seed/${seed}/640/400`;

export const blogPosts: BlogPost[] = [
  {
    id: "blog-1",
    slug: "camping-kit-la-gi-9-nhom-do-bat-buoc",
    title: "Camping Kit là gì? 9 nhóm đồ cắm trại bắt buộc phải có",
    excerpt:
      "Chuẩn bị đồ cắm trại lần đầu và chưa biết bắt đầu từ đâu? Đây là danh sách 9 nhóm vật dụng cơ bản không thể thiếu cho một chuyến đi trọn vẹn.",
    image: img("camping-kit-la-gi"),
    date: "2026-06-12",
    author: "Đội ngũ Glamorous Camping",
    category: "Kinh nghiệm",
    content: [
      "Một chuyến cắm trại trọn vẹn bắt đầu từ việc chuẩn bị đúng và đủ đồ dùng. Dưới đây là 9 nhóm vật dụng cơ bản mà Glamorous Camping khuyên bạn nên có trong balo.",
      "1. Lều trại phù hợp số người và thời tiết. 2. Túi ngủ và đệm ngủ giữ ấm. 3. Bàn ghế gấp gọn. 4. Bếp và dụng cụ nấu ăn. 5. Đèn chiếu sáng đa dạng. 6. Balo chống nước. 7. Thùng đá giữ lạnh thực phẩm. 8. Phụ kiện lọc nước, thảm trải. 9. Trang phục giữ ấm phù hợp.",
      "Đầu tư đúng vật dụng ngay từ đầu sẽ giúp bạn tận hưởng trọn vẹn thiên nhiên mà không lo về sự cố phát sinh giữa chuyến đi.",
    ],
  },
  {
    id: "blog-2",
    slug: "kinh-nghiem-chon-le-trai-phu-hop",
    title: "Kinh nghiệm chọn lều trại phù hợp cho từng kiểu địa hình",
    excerpt:
      "Lều 2 người, lều gia đình hay lều glamping? Cùng tìm hiểu cách chọn lều trại phù hợp với nhu cầu và địa hình cắm trại của bạn.",
    image: img("chon-le-trai-phu-hop"),
    date: "2026-05-28",
    author: "Đội ngũ Glamorous Camping",
    category: "Kinh nghiệm",
    content: [
      "Chọn lều trại không chỉ dựa vào số người sử dụng mà còn phụ thuộc vào địa hình, thời tiết và phong cách cắm trại bạn hướng tới.",
      "Với các chuyến trekking đường dài, lều siêu nhẹ 1-2 người là lựa chọn tối ưu. Trong khi đó, các gia đình đi cắm trại cuối tuần nên ưu tiên lều pop-up dựng nhanh hoặc lều glamping nhiều phòng.",
      "Đừng quên kiểm tra chỉ số chống nước (từ 3000mm trở lên) và chất liệu khung lều trước khi quyết định mua.",
    ],
  },
  {
    id: "blog-3",
    slug: "tong-quan-ve-cam-trai-kien-thuc-nen-tang",
    title: "Tổng quan về cắm trại - kiến thức nền tảng cho người mới",
    excerpt:
      "Từ việc chọn địa điểm, dựng lều đến xử lý tình huống ngoài trời - bài viết tổng hợp kiến thức nền tảng cho người mới bắt đầu cắm trại.",
    image: img("tong-quan-cam-trai"),
    date: "2026-05-10",
    author: "Đội ngũ Glamorous Camping",
    category: "Kiến thức cơ bản",
    content: [
      "Cắm trại là hoạt động ngoài trời giúp con người gần gũi hơn với thiên nhiên. Để có một chuyến đi an toàn, người mới bắt đầu cần nắm vững một số kiến thức cơ bản.",
      "Chọn địa điểm cắm trại có nguồn nước sạch, địa hình bằng phẳng, tránh xa khu vực dễ ngập lụt. Luôn mang theo đủ nước uống, đồ sơ cứu và thông báo lịch trình cho người thân.",
      "Cuối cùng, hãy tôn trọng nguyên tắc Leave No Trace - không để lại rác thải, giữ gìn vệ sinh khu cắm trại cho những người đến sau.",
    ],
  },
  {
    id: "blog-4",
    slug: "meo-giu-lua-trai-qua-dem",
    title: "5 mẹo giữ lửa trại cháy đều suốt đêm",
    excerpt:
      "Lửa trại không chỉ để sưởi ấm mà còn tạo không khí ấm cúng cho cả nhóm. Đây là 5 mẹo nhỏ giúp lửa trại cháy bền và an toàn.",
    image: img("meo-giu-lua-trai"),
    date: "2026-04-22",
    author: "Đội ngũ Glamorous Camping",
    category: "Mẹo hay",
    content: [
      "Chọn củi khô, chẻ nhỏ vừa phải và xếp theo hình chóp để lửa bắt nhanh và cháy đều hơn.",
      "Luôn chuẩn bị hố lửa hoặc vòng đá quây quanh để kiểm soát lửa an toàn, tránh cháy lan ra khu vực cỏ khô xung quanh.",
      "Dự trữ thêm bếp gas hoặc bếp cồn dự phòng cho những đêm mưa ẩm, củi khó bắt lửa.",
    ],
  },
  {
    id: "blog-5",
    slug: "trang-phuc-can-mang-khi-cam-trai-mua-lanh",
    title: "Trang phục cần mang khi cắm trại mùa lạnh",
    excerpt:
      "Nhiệt độ xuống thấp về đêm là thử thách lớn khi cắm trại mùa đông. Chuẩn bị trang phục đúng cách sẽ giúp bạn giữ ấm trọn vẹn.",
    image: img("trang-phuc-cam-trai"),
    date: "2026-03-15",
    author: "Đội ngũ Glamorous Camping",
    category: "Kinh nghiệm",
    content: [
      "Nguyên tắc mặc nhiều lớp (layering) là chìa khoá để giữ ấm hiệu quả: lớp trong thấm hút mồ hôi, lớp giữa giữ nhiệt, lớp ngoài chống gió và nước.",
      "Đừng quên mang theo túi ngủ có giới hạn nhiệt độ phù hợp, tất giữ ấm và mũ len để hạn chế thất thoát nhiệt qua đầu.",
      "Kết hợp cùng túi sưởi hoặc đèn sưởi mini sẽ giúp đêm cắm trại mùa lạnh trở nên dễ chịu hơn rất nhiều.",
    ],
  },
  {
    id: "blog-6",
    slug: "glamping-la-gi-xu-huong-cam-trai-sang-trong",
    title: "Glamping là gì? Xu hướng cắm trại sang trọng đang lên ngôi",
    excerpt:
      "Glamping - sự kết hợp giữa glamorous và camping - mang đến trải nghiệm cắm trại tiện nghi, sang trọng nhưng vẫn gần gũi thiên nhiên.",
    image: img("kinh-nghiem-glamping"),
    date: "2026-02-20",
    author: "Đội ngũ Glamorous Camping",
    category: "Xu hướng",
    content: [
      "Glamping (glamorous camping) là hình thức cắm trại cao cấp, kết hợp giữa sự tiện nghi của khách sạn và không gian thiên nhiên hoang sơ.",
      "Một bộ glamping tiêu chuẩn thường gồm lều lớn nhiều phòng, giường cắm trại êm ái, đèn trang trí ấm áp và bàn ghế dã ngoại cao cấp.",
      "Đây là lựa chọn lý tưởng cho những ai muốn tận hưởng thiên nhiên mà không phải đánh đổi sự thoải mái quen thuộc hàng ngày.",
    ],
  },
];
