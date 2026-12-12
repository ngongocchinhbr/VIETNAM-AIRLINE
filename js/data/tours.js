window.APP_DATA = window.APP_DATA || {};

window.APP_DATA.TOURS = [
  {
    id: "TOUR-PQ01",
    title: "Phú Quốc – Đảo Ngọc & Cáp Treo Hòn Thơm",
    featured: true,
    thumbnail: "./images/tour-phu-quoc.svg",
    tourOperator: "Vietjet Holidays",
    durationLabel: "3 Ngày 2 Đêm",
    airlineCode: "VJ",
    airlineName: "VietJet Air",
    aircraft: "Airbus A321neo",
    fromCode: "SGN",
    fromCity: "TP. Hồ Chí Minh",
    toCode: "PQC",
    toCity: "Phú Quốc",
    departDate: "2026-12-20",
    departTime: "08:15",
    flightDuration: "1g 05p",
    price: 4590000,
    services: ["Vé máy bay khứ hồi", "Resort 4 sao", "Cáp treo Hòn Thơm", "Ăn sáng buffet"],
    itinerary: [
      {
        day: 1,
        title: "TP.HCM – Phú Quốc – Grand World",
        description: "Bay VietJet Air đến sân bay Phú Quốc, xe đón về nhận phòng resort, tự do dạo chơi và xem show sắc màu Venice tại Grand World."
      },
      {
        day: 2,
        title: "Tour 4 Đảo – Lặn ngắm san hô – Hòn Thơm",
        description: "Lên cano khám phá Hòn Mây Rút, Hòn Gầm Ghì, dùng bữa trưa hải sản và trải nghiệm tuyến cáp treo 3 dây vượt biển dài nhất thế giới."
      },
      {
        day: 3,
        title: "Chợ Dương Đông – Mua đặc sản – Bay về TP.HCM",
        description: "Tham quan nhà thùng nước mắm, vườn tiêu xanh và làm thủ tục bay về TP.HCM."
      }
    ]
  },
  {
    id: "TOUR-DN02",
    title: "Đà Nẵng – Bà Nà Hills – Phố Cổ Hội An",
    featured: true,
    thumbnail: "./images/tour-da-nang.svg",
    tourOperator: "Vietravel Tours",
    durationLabel: "4 Ngày 3 Đêm",
    airlineCode: "VU",
    airlineName: "Vietravel Airlines",
    aircraft: "Airbus A321",
    fromCode: "SGN",
    fromCity: "TP. Hồ Chí Minh",
    toCode: "DAD",
    toCity: "Đà Nẵng",
    departDate: "2026-12-21",
    departTime: "07:00",
    flightDuration: "1g 25p",
    price: 5390000,
    services: ["Vé máy bay khứ hồi", "Khách sạn 4 sao gần biển", "Vé cáp treo Bà Nà", "Xe du lịch đời mới"],
    itinerary: [
      {
        day: 1,
        title: "TP.HCM – Đà Nẵng – Bán đảo Sơn Trà",
        description: "Đáp chuyến bay sáng đến Đà Nẵng, viếng chùa Linh Ứng Bãi Bụt và tắm biển Mỹ Khê."
      },
      {
        day: 2,
        title: "Bà Nà Hills – Cầu Vàng – Làng Pháp",
        description: "Trải nghiệm khí hậu 4 mùa trên đỉnh Bà Nà, check-in Cầu Vàng và khu vui chơi Fantasy Park."
      },
      {
        day: 3,
        title: "Ngũ Hành Sơn – Phố cổ Hội An về đêm",
        description: "Khám phá danh thắng Ngũ Hành Sơn, thả đèn hoa đăng trên sông Hoài tại Hội An."
      },
      {
        day: 4,
        title: "Chợ Hàn – Đặc sản miền Trung – Bay về",
        description: "Mua sắm đặc sản địa phương và khởi hành ra sân bay Đà Nẵng trở về."
      }
    ]
  },
  {
    id: "TOUR-DL03",
    title: "Đà Lạt – Săn Mây Cầu Đất & Thung Lũng Hoa",
    featured: true,
    thumbnail: "./images/tour-da-lat.svg",
    tourOperator: "Vietjet Holidays",
    durationLabel: "3 Ngày 2 Đêm",
    airlineCode: "VJ",
    airlineName: "VietJet Air",
    aircraft: "Airbus A320",
    fromCode: "SGN",
    fromCity: "TP. Hồ Chí Minh",
    toCode: "DLI",
    toCity: "Đà Lạt",
    departDate: "2026-12-22",
    departTime: "05:30",
    flightDuration: "55p",
    price: 3690000,
    services: ["Vé máy bay khứ hồi", "Khách sạn trung tâm", "Xe đưa đón", "Vé tham quan"],
    itinerary: [
      {
        day: 1,
        title: "TP.HCM – Đà Lạt – Quảng trường Lâm Viên",
        description: "Bay sáng sớm đến sân bay Liên Khương, check-in nụ hoa Atiso khổng lồ, dạo hồ Xuân Hương."
      },
      {
        day: 2,
        title: "Đồi chè Cầu Đất – Thiền viện Trúc Lâm",
        description: "Săn mây sáng sớm tại đồi chè Cầu Đất, tham quan vườn dâu công nghệ cao và thác Datanla."
      },
      {
        day: 3,
        title: "Chợ Đà Lạt – Bay về TP.HCM",
        description: "Thưởng thức cà phê sáng, mua mứt đặc sản và bay về TP.HCM."
      }
    ]
  },
  {
    id: "TOUR-HL04",
    title: "Hà Nội – Du Thuyền Vịnh Hạ Long 5 Sao",
    featured: true,
    thumbnail: "./images/tour-ha-long.svg",
    tourOperator: "Vietnam Airlines Holidays",
    durationLabel: "4 Ngày 3 Đêm",
    airlineCode: "VN",
    airlineName: "Vietnam Airlines",
    aircraft: "Boeing 787-9 Dreamliner",
    fromCode: "SGN",
    fromCity: "TP. Hồ Chí Minh",
    toCode: "HAN",
    toCity: "Hà Nội",
    departDate: "2026-12-20",
    departTime: "10:15",
    flightDuration: "2g 10p",
    price: 7850000,
    services: ["Vé Vietnam Airlines khứ hồi", "Du thuyền 5 sao ngủ đêm", "Chèo Kayak", "Bữa ăn hải sản"],
    itinerary: [
      {
        day: 1,
        title: "TP.HCM – Hà Nội – Phố Cổ 36 Phố Phường",
        description: "Bay Boeing 787 ra Hà Nội, nhận phòng khách sạn và dạo bộ Hồ Gươm."
      },
      {
        day: 2,
        title: "Hà Nội – Vịnh Hạ Long – Hang Sửng Sốt",
        description: "Di chuyển cao tốc tới cảng Tuần Châu, lên du thuyền 5 sao thăm vịnh và chèo kayak."
      },
      {
        day: 3,
        title: "Đảo Ti Tốp – Về Hà Nội – Văn Miếu",
        description: "Ngắm bình minh trên vịnh, quay về Hà Nội tham quan Văn Miếu Quốc Tử Giám."
      },
      {
        day: 4,
        title: "Lăng Bác – Chùa Một Cột – Bay về",
        description: "Tham quan cụm di tích Ba Đình trước khi ra sân bay Nội Bài."
      }
    ]
  },
  {
    id: "TOUR-NT05",
    title: "Nha Trang – VinWonders & Lặn Biển Hòn Mun",
    featured: true,
    thumbnail: "./images/tour-nha-trang.svg",
    tourOperator: "Bamboo Holidays",
    durationLabel: "3 Ngày 2 Đêm",
    airlineCode: "QH",
    airlineName: "Bamboo Airways",
    aircraft: "Airbus A321",
    fromCode: "HAN",
    fromCity: "Hà Nội",
    toCode: "CXR",
    toCity: "Nha Trang",
    departDate: "2026-12-23",
    departTime: "13:40",
    flightDuration: "1g 50p",
    price: 4990000,
    services: ["Vé máy bay khứ hồi", "Khách sạn mặt biển 4 sao", "Vé VinWonders", "Tắm bùn khoáng"],
    itinerary: [
      {
        day: 1,
        title: "Hà Nội – Cam Ranh – Trung tâm Nha Trang",
        description: "Đáp sân bay Cam Ranh, nhận phòng và thưởng thức hải sản dọc đường Trần Phú."
      },
      {
        day: 2,
        title: "Đảo Hòn Mun – Khu vui chơi VinWonders",
        description: "Lặn ngắm san hô buổi sáng, buổi chiều vui chơi công viên giải trí VinWonders và xem Tata Show."
      },
      {
        day: 3,
        title: "Tháp Bà Ponagar – Tắm bùn – Bay về",
        description: "Tham quan Tháp Bà cổ kính, thư giãn tắm bùn khoáng nóng và bay về Hà Nội."
      }
    ]
  },
  {
    id: "TOUR-SG06",
    title: "Singapore – Gardens by the Bay & Sentosa",
    featured: true,
    thumbnail: "./images/tour-singapore.svg",
    tourOperator: "SQ Vacations",
    durationLabel: "4 Ngày 3 Đêm",
    airlineCode: "SQ",
    airlineName: "Singapore Airlines",
    aircraft: "Airbus A350-900",
    fromCode: "SGN",
    fromCity: "TP. Hồ Chí Minh",
    toCode: "SIN",
    toCity: "Singapore",
    departDate: "2026-12-24",
    departTime: "12:15",
    flightDuration: "2g 05p",
    price: 12900000,
    services: ["Vé Singapore Airlines", "Khách sạn 4 sao trung tâm", "Vé Gardens by the Bay", "Hướng dẫn viên tiếng Việt"],
    itinerary: [
      {
        day: 1,
        title: "TP.HCM – Changi Jewel – Marina Bay",
        description: "Bay Singapore Airlines đến sân bay Changi, tham quan thác nước Jewel Rain Vortex và công viên Merlion."
      },
      {
        day: 2,
        title: "Gardens by the Bay – China Town",
        description: "Khám phá nhà kính Flower Dome, Cloud Forest và thưởng thức ẩm thực khu phố Hoa."
      },
      {
        day: 3,
        title: "Đảo Sentosa – Universal Studios",
        description: "Vui chơi cả ngày tại đảo giải trí Sentosa và xem nhạc nước Wings of Time."
      },
      {
        day: 4,
        title: "Mua sắm Orchard Road – Bay về TP.HCM",
        description: "Tự do mua sắm miễn thuế trước khi đáp chuyến bay về Việt Nam."
      }
    ]
  },
  {
    id: "TOUR-BK07",
    title: "Bangkok – Pattaya – Đảo San Hô & Chùa Vàng",
    featured: true,
    thumbnail: "./images/tour-bangkok.svg",
    tourOperator: "Vietjet Holidays",
    durationLabel: "5 Ngày 4 Đêm",
    airlineCode: "VJ",
    airlineName: "VietJet Air",
    aircraft: "Airbus A321",
    fromCode: "SGN",
    fromCity: "TP. Hồ Chí Minh",
    toCode: "BKK",
    toCity: "Bangkok",
    departDate: "2026-12-23",
    departTime: "11:05",
    flightDuration: "1g 30p",
    price: 7490000,
    services: ["Vé máy bay khứ hồi 20kg hành lý", "Khách sạn 4 sao", "Du thuyền sông Chao Phraya", "Buffet Baiyoke 86 tầng"],
    itinerary: [
      {
        day: 1,
        title: "TP.HCM – Bangkok – Thành phố biển Pattaya",
        description: "Đáp sân bay Suvarnabhumi, khởi hành đi Pattaya, thưởng thức Alcazar Show."
      },
      {
        day: 2,
        title: "Đảo San Hô Coral – Trân Bảo Phật Sơn",
        description: "Tắm biển đảo Coral, tham quan tượng Phật khắc vàng trên vách núi."
      },
      {
        day: 3,
        title: "Pattaya – Bangkok – Chùa Thuyền Wat Yannawa",
        description: "Quay về Bangkok, dạo thuyền sông Chao Phraya và viếng chùa linh thiêng."
      },
      {
        day: 4,
        title: "Chùa Phật Vàng – Buffet Baiyoke – IconSiam",
        description: "Dùng buffet trưa tại tòa nhà 86 tầng và mua sắm tại trung tâm IconSiam."
      },
      {
        day: 5,
        title: "Chợ Chatuchak / Big C – Bay về",
        description: "Mua quà lưu niệm Thái Lan và bay về TP.HCM."
      }
    ]
  },
  {
    id: "TOUR-KR08",
    title: "Seoul – Đảo Nami – Công Viên Everland",
    featured: true,
    thumbnail: "./images/tour-seoul.svg",
    tourOperator: "Saigontourist",
    durationLabel: "5 Ngày 4 Đêm",
    airlineCode: "VN",
    airlineName: "Vietnam Airlines",
    aircraft: "Airbus A350-900",
    fromCode: "SGN",
    fromCity: "TP. Hồ Chí Minh",
    toCode: "ICN",
    toCity: "Seoul",
    departDate: "2026-12-25",
    departTime: "23:10",
    flightDuration: "5g 05p",
    price: 15800000,
    services: ["Vé Vietnam Airlines khứ hồi", "Visa đoàn Hàn Quốc", "Khách sạn 4 sao", "Vé Everland & Nami"],
    itinerary: [
      {
        day: 1,
        title: "TP.HCM – Bay đêm đến Seoul",
        description: "Làm thủ tục tại sân bay Tân Sơn Nhất, nghỉ đêm trên máy bay Airbus A350."
      },
      {
        day: 2,
        title: "Đảo Nami – Tháp Namsan Seoul",
        description: "Check-in hàng cây ngân hạnh đảo Nami và ngắm toàn cảnh Seoul từ tháp Namsan."
      },
      {
        day: 3,
        title: "Công viên giải trí Everland – Làm Kim Chi",
        description: "Trải nghiệm mặc Hanbok truyền thống và vui chơi tại Everland."
      },
      {
        day: 4,
        title: "Cung điện Gyeongbokgung – Phố Myeongdong",
        description: "Tham quan Hoàng cung lớn nhất Hàn Quốc và mua sắm mỹ phẩm tại Myeongdong."
      },
      {
        day: 5,
        title: "Làng cổ Bukchon – Bay về Việt Nam",
        description: "Dạo làng cổ Bukchon Hanok và ra sân bay Incheon bay về."
      }
    ]
  },
  {
    id: "TOUR-JP09",
    title: "Tokyo – Núi Phú Sĩ – Làng Cổ Oshino Hakkai",
    featured: false,
    thumbnail: "./images/tour-tokyo.svg",
    tourOperator: "SQ Vacations",
    durationLabel: "6 Ngày 5 Đêm",
    airlineCode: "SQ",
    airlineName: "Singapore Airlines",
    aircraft: "Boeing 787-10",
    fromCode: "SGN",
    fromCity: "TP. Hồ Chí Minh",
    toCode: "NRT",
    toCity: "Tokyo",
    departDate: "2026-12-26",
    departTime: "16:00",
    flightDuration: "8g 30p",
    price: 26900000,
    services: ["Vé Singapore Airlines", "Trải nghiệm tàu Shinkansen", "Tắm khoáng Onsen", "Visa Nhật Bản"],
    itinerary: [
      {
        day: 1,
        title: "TP.HCM – Quá cảnh Singapore – Tokyo",
        description: "Bay Boeing 787-10 đến sân bay Narita, bắt đầu hành trình xứ sở Mặt trời mọc."
      },
      {
        day: 2,
        title: "Chùa Asakusa – Tháp Tokyo Skytree",
        description: "Tham quan ngôi chùa cổ nhất Tokyo và khu phố điện tử Akihabara."
      },
      {
        day: 3,
        title: "Núi Phú Sĩ – Làng cổ Oshino Hakkai",
        description: "Lên trạm 5 Núi Phú Sĩ, dạo làng cổ nước suối trong vắt và tắm Onsen."
      },
      {
        day: 4,
        title: "Tàu siêu tốc Shinkansen – Mua sắm Shinjuku",
        description: "Trải nghiệm tàu viên đạn Shinkansen và tự do ẩm thực tại Shinjuku."
      },
      {
        day: 5,
        title: "Vịnh Odaiba – Mua sắm miễn thuế",
        description: "Chụp ảnh tượng Nữ thần Tự do phiên bản Tokyo và mua sắm."
      },
      {
        day: 6,
        title: "Narita – Bay về TP.HCM",
        description: "Ra sân bay quốc tế Narita đáp chuyến bay trở về."
      }
    ]
  },
  {
    id: "TOUR-HN10",
    title: "Hà Nội – Ninh Bình – Tràng An – Bái Đính",
    featured: false,
    thumbnail: "./images/tour-ha-noi.svg",
    tourOperator: "Pacific Travel",
    durationLabel: "3 Ngày 2 Đêm",
    airlineCode: "BL",
    airlineName: "Pacific Airlines",
    aircraft: "Airbus A320",
    fromCode: "SGN",
    fromCity: "TP. Hồ Chí Minh",
    toCode: "HAN",
    toCity: "Hà Nội",
    departDate: "2026-12-21",
    departTime: "18:45",
    flightDuration: "2g 10p",
    price: 4290000,
    services: ["Vé máy bay khứ hồi", "Khách sạn 3 sao phố cổ", "Thuyền Tràng An", "Xe đưa đón"],
    itinerary: [
      {
        day: 1,
        title: "TP.HCM – Hà Nội – Ẩm thực Phố Cổ",
        description: "Đáp chuyến bay tối ra Hà Nội, nhận phòng khách sạn khu Hoàn Kiếm."
      },
      {
        day: 2,
        title: "Quần thể danh thắng Tràng An – Chùa Bái Đính",
        description: "Ngồi thuyền xuyên hang động Tràng An di sản UNESCO và vãn cảnh chùa Bái Đính."
      },
      {
        day: 3,
        title: "Hồ Hoàn Kiếm – Cầu Thê Húc – Bay về",
        description: "Thưởng thức phở Hà Nội, cà phê trứng và ra sân bay Nội Bài."
      }
    ]
  }
];
