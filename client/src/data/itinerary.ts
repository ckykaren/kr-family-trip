// 首爾濟州家族旅遊行程資料
// Design: Mobile-first, large text, easy tap targets for elderly users

export interface Restaurant {
  name: string;
  nameCn: string;
  type: string;
  priceRange: string;
  note: string;
  mapUrl: string;
}

export interface Attraction {
  id: string;
  name: string;
  nameCn: string;
  time: string;
  duration: string;
  description: string;
  tips: string;
  mapUrl: string;
  googleMapsEmbed: string;
  tags: string[];
  restaurants: Restaurant[];
  icon: string;
}

export interface DayPlan {
  day: number;
  date: string;
  dateShort: string;
  weekday: string;
  city: "首爾" | "濟州" | "移動";
  theme: string;
  emoji: string;
  heroNote?: string;
  attractions: Attraction[];
}

export const itinerary: DayPlan[] = [
  // ─────────────────────────────────────────────
  // DAY 1 — 6/13 抵達首爾
  // ─────────────────────────────────────────────
  {
    day: 1,
    date: "2026年6月13日",
    dateShort: "6/13",
    weekday: "星期六",
    city: "首爾",
    theme: "抵達首爾・延南洞安頓",
    emoji: "✈️",
    attractions: [
      {
        id: "icn-arrival",
        name: "Incheon International Airport",
        nameCn: "仁川國際機場抵達",
        time: "14:25",
        duration: "約1.5小時（出關+行李）",
        description:
          "搭乘 UO630 航班，下午 14:25 抵達仁川機場。辦理入境手續及領取行李後，預計 16:00 完成。建議安排包車直接前往延南洞住宿（Seongmisan-ro 16-gil, Mapo-gu），車程約 1 小時，避免長者與幼童搬運行李轉乘地鐵的辛勞。",
        tips: "💡 建議提前預訂機場包車，可在 KKday 或 Klook 預訂，司機會在出口等候接送。車程約 1 小時，預計 17:00 抵達住宿。",
        mapUrl: "https://www.google.com/maps/search/Incheon+International+Airport",
        googleMapsEmbed:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3173.2!2d126.4507!3d37.4602!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357b46e3b4b0b0b1%3A0x7e1e1e1e1e1e1e1e!2sIncheon+International+Airport!5e0!3m2!1szh-TW!2skr!4v1",
        tags: ["交通", "機場"],
        icon: "✈️",
        restaurants: [],
      },
      {
        id: "yeonnam-checkin",
        name: "Airbnb Yeonnam-dong",
        nameCn: "延南洞 Airbnb 入住",
        time: "約17:00",
        duration: "安頓行李",
        description:
          "抵達位於 Seongmisan-ro 16-gil, Mapo-gu 的 Airbnb，安頓行李稍作休息。住宿緊鄰京義線林蔭道公園，環境清幽，步行即可到達弘大商圈。",
        tips: "💡 今晚以輕鬆為主，讓長者與幼童充分休息，適應時差。晚餐安排在附近的風川鰻魚延南店。",
        mapUrl: "https://www.google.com/maps/search/Seongmisan-ro+16-gil+Mapo-gu+Seoul",
        googleMapsEmbed:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3162.0!2d126.9245!3d37.5665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357c98e4f6a0a0a1%3A0x7e1e1e1e1e1e1e1e!2sYeonnam-dong%2C+Mapo-gu%2C+Seoul!5e0!3m2!1szh-TW!2skr!4v1",
        tags: ["住宿", "休息"],
        icon: "🏠",
        restaurants: [],
      },
      {
        id: "pungcheon-eel",
        name: "Pungcheon Jangeo Yeonnam",
        nameCn: "風川鰻魚 延南店（晚餐）",
        time: "18:30",
        duration: "約1.5小時",
        description:
          "風川（풍천）鰻魚是韓國著名的滋補料理，以炭火烤鰻魚聞名，肉質鮮嫩油脂豐富。延南店距離住宿步行可達，是抵達首爾第一晚的滋補佳選。鰻魚富含蛋白質與膠原蛋白，非常適合長者補充體力，消除長途飛行的疲勞。",
        tips: "💡 韓國鰻魚有兩種食法：鹽烤（소금구이）和醬烤（양념구이），建議各點一份。可配白飯和傳統小菜。",
        mapUrl: "https://www.google.com/maps/search/풍천장어+연남동+서울",
        googleMapsEmbed:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3162.0!2d126.9245!3d37.5665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357c98e4f6a0a0a1%3A0x7e1e1e1e1e1e1e1e!2sYeonnam-dong%2C+Mapo-gu%2C+Seoul!5e0!3m2!1szh-TW!2skr!4v1",
        tags: ["晚餐", "鰻魚", "滋補", "長者友善"],
        icon: "🐟",
        restaurants: [
          {
            name: "Pungcheon Jangeo Yeonnam",
            nameCn: "風川鰻魚 延南店",
            type: "韓式炭火烤鰻魚",
            priceRange: "₩25,000–35,000/人",
            note: "鹽烤＋醬烤各一份，配白飯及傳統小菜，滋補養生",
            mapUrl: "https://www.google.com/maps/search/풍천장어+연남동+서울",
          },
        ],
      },
    ],
  },
  // ─────────────────────────────────────────────
  // DAY 2 — 6/14 京義線書街・益善洞
  // ─────────────────────────────────────────────
  {
    day: 2,
    date: "2026年6月14日",
    dateShort: "6/14",
    weekday: "星期日",
    city: "首爾",
    theme: "京義線書街・益善洞韓屋村",
    emoji: "📚",
    attractions: [
      {
        id: "gyeongui-book-street",
        name: "Gyeongui Line Book Street",
        nameCn: "「京義線書街」林蔭道散步",
        time: "11:00",
        duration: "約1小時",
        description:
          "京義線林蔭道是首爾最受歡迎的綠色步道之一，地面平坦適合長者散步。書街段設有多間特色書店、小吃攤及小店，青少年可逛書店選購韓國漫畫或文創卡，長者則可在樹蔭下乘涼散步。住宿就在附近，步行即可抵達。",
        tips: "💡 散步後可在附近咖啡廳休息，步行到「滿足五香豬腳 弘大店」享用午餐。",
        mapUrl: "https://www.google.com/maps/search/경의선+책거리+서울",
        googleMapsEmbed:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3162.5!2d126.9245!3d37.5595!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357c98e4f6a0a0b2%3A0x7e1e1e1e1e1e1e1e!2sGyeongui+Line+Forest+Road+Book+Street!5e0!3m2!1szh-TW!2skr!4v1",
        tags: ["散步", "長者友善", "林蔭道", "書店"],
        icon: "📚",
        restaurants: [],
      },
      {
        id: "manjok-jokbal",
        name: "Manjok Ohyang Jokbal Hongdae",
        nameCn: "【滿足五香豬腳 弘大店】（午餐）",
        time: "12:30",
        duration: "約1小時",
        description:
          "韓國著名豬腳品牌，以五香料混合小火慢燉著稱，肉質軟嫩入口即化。弘大店距住宿步行可達。豬腳骨少、軟嫩易嚼，長者特別適合。",
        tips: "💡 必點：五香豬腳（오향족발），可配冷麵或白飯。建議提前預約或早點到達。",
        mapUrl: "https://www.google.com/maps/search/만족오향족발+홍대+서울",
        googleMapsEmbed:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3162.0!2d126.9245!3d37.5565!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357c98e4f0000001%3A0x7e1e1e1e1e1e1e1e!2sHongdae%2C+Seoul!5e0!3m2!1szh-TW!2skr!4v1",
        tags: ["午餐", "豬腳", "長者友善"],
        icon: "🥩",
        restaurants: [
          {
            name: "Manjok Ohyang Jokbal Hongdae",
            nameCn: "滿足五香豬腳 弘大店",
            type: "韓式豬腳",
            priceRange: "₩20,000–30,000/份",
            note: "五香豬腳，軟嫩入口即化，長者特別適合",
            mapUrl: "https://www.google.com/maps/search/만족오향족발+홍대+서울",
          },
        ],
      },
      {
        id: "ikseon-dong",
        name: "Ikseon-dong Hanok Village",
        nameCn: "益善洞韓屋村（全體齊人）",
        time: "14:30",
        duration: "約2小時",
        description:
          "首爾保存最完整的傳統韓屋村落，巷弄之間散落著特色咖啡廳、工藝品店、傳統甜品店。長者會喜歡這裡濃厚的傳統氛圍，可漫步欣賞韓屋建築。青少年可在特色咖啡廳打卡。小山丘地形稍有起伏，長者請穿穩底鞋。",
        tips: "💡 益善洞在地鐵安國站附近，從弘大乘地鐵約 15 分鐘。青少年可在附近進行購物或喝茶。",
        mapUrl: "https://www.google.com/maps/search/익선동+한옥마을+서울",
        googleMapsEmbed:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3162.0!2d126.9920!3d37.5742!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357ca2d3e0000003%3A0x7e1e1e1e1e1e1e1e!2sIkseon-dong%2C+Seoul!5e0!3m2!1szh-TW!2skr!4v1",
        tags: ["傳統韓屋", "文化古蹟", "咖啡廳", "長者友善"],
        icon: "🏯",
        restaurants: [
          {
            name: "Ikseon-dong Traditional Tea",
            nameCn: "益善洞傳統茶室",
            type: "傳統韓茶、小吃",
            priceRange: "₩8,000–15,000/人",
            note: "韓屋小店內的傳統茶室，長者最愛的休息場所",
            mapUrl: "https://www.google.com/maps/search/익선동+전통찻집+서울",
          },
        ],
      },
      {
        id: "sinjin-island-crab",
        name: "Sinjindo Ganjang Gejang Hongdae",
        nameCn: "【新津島醬蟹】（晚餐）",
        time: "18:30",
        duration: "約1.5小時",
        description:
          "醬蟹（간장게장）被稱為「韓國的飯偷」，是用醬油醃製的生蟹，肉質細嫩鮮甜。新津島是首爾知名的醬蟹專門店，弘大店距住宿步行可達。配白飯將蟹肉拌入飯中，極為香滑。",
        tips: "⚠️ 醬蟹為生食，小朋友不宜點食。建議提前預約，弘大店很受歡迎，旺季容易客滿。",
        mapUrl: "https://www.google.com/maps/search/신진도+간장게장+홍대+서울",
        googleMapsEmbed:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3162.0!2d126.9245!3d37.5565!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357c98e4f0000001%3A0x7e1e1e1e1e1e1e1e!2sHongdae%2C+Seoul!5e0!3m2!1szh-TW!2skr!4v1",
        tags: ["晚餐", "醬蟹", "海鮮", "特色美食"],
        icon: "🦀",
        restaurants: [
          {
            name: "Sinjindo Ganjang Gejang Hongdae",
            nameCn: "新津島醬蟹 弘大店",
            type: "醬蟹（醬油醃生蟹）",
            priceRange: "₩35,000–60,000/人",
            note: "醬蟹配白飯最香，可加點蟹腹小菜。小朋友另點小菜。",
            mapUrl: "https://www.google.com/maps/search/신진도+간장게장+홍대+서울",
          },
        ],
      },
    ],
  },
  // ─────────────────────────────────────────────
  // DAY 3 — 6/15 COEX・現代百貨・牛火慶生
  // ─────────────────────────────────────────────
  {
    day: 3,
    date: "2026年6月15日",
    dateShort: "6/15",
    weekday: "星期一",
    city: "首爾",
    theme: "COEX星空圖書館・現代百貨",
    emoji: "📚",
    heroNote: "🎉 家人生日快樂！",
    attractions: [
      {
        id: "coex-library",
        name: "COEX Starfield Library",
        nameCn: "COEX星空圖書館",
        time: "11:30",
        duration: "約1小時",
        description:
          "位於三成洞 COEX Mall 內的著名星空圖書館，高達兩層樓的巨型書架展示數萬冊書籍，是首爾最著名的打卡地點之一。圖書館免費入場，全室內冷氣，長者可在面對書架的座位休息，青少年可拍照打卡。",
        tips: "💡 免費入場！位於 COEX Mall B1，地鐵三成站直連。圖書館內請保持安靜，適合全家安靜參觀。",
        mapUrl: "https://www.google.com/maps/search/COEX+Starfield+Library+Seoul",
        googleMapsEmbed:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3163.5!2d127.0588!3d37.5126!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357ca5d0e0000003%3A0x7e1e1e1e1e1e1e1e!2sCOEX+Starfield+Library!5e0!3m2!1szh-TW!2skr!4v1",
        tags: ["室內", "免費", "打卡", "冷氣", "長者友善"],
        icon: "📚",
        restaurants: [
          {
            name: "COEX Mall Food Court",
            nameCn: "COEX Mall 美食廣場",
            type: "多元選擇",
            priceRange: "₩12,000–25,000/人",
            note: "韓食、日食、西式均有，適合各年齡層口味",
            mapUrl: "https://www.google.com/maps/search/COEX+Mall+food+court+Seoul",
          },
        ],
      },
      {
        id: "hyundai-dept",
        name: "Hyundai Department Store COEX / Hangang Park",
        nameCn: "現代百貨購物 / 漢江公園",
        time: "13:30",
        duration: "約2.5小時",
        description:
          "下午可選擇在 COEX 旁邊的現代百貨購物，或步行前往附近的漢江公園散步。現代百貨內有各大品牌及韓國本土設計店，長者可在店內咖啡廳休息；漢江公園視野廣闊，適合幼童在草地玩耍。",
        tips: "💡 如果天氣好，建議前往漢江公園吹風，幼童可在草地玩耍。如果天氣炎熱，則留在現代百貨內冷氣購物。",
        mapUrl: "https://www.google.com/maps/search/현대백화점+코엑스+서울",
        googleMapsEmbed:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3163.5!2d127.0588!3d37.5126!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357ca5d0e0000004%3A0x7e1e1e1e1e1e1e1e!2sHyundai+Department+Store+COEX!5e0!3m2!1szh-TW!2skr!4v1",
        tags: ["購物", "百貨公司", "公園", "幼童友善"],
        icon: "🛍️",
        restaurants: [],
      },
      {
        id: "woohwa-birthday",
        name: "Woohwa Korean BBQ Hongdae",
        nameCn: "🎂 【Uhwa (우화 홍대)】韓牛烤肉慶生",
        time: "19:30",
        duration: "約2小時",
        description:
          "弘大最頂級的韓牛專賣店，供應 1++ No.9 等級韓牛（全韓國最高等級，僅佔3%）。全程由專人桌邊炭火代烤，長者完全不需費力。提供中文平板點餐，香港家庭無障礙。肉質入口即化，炭火香氣濃郁！",
        tips: "⚠️ 強烈建議提前1–2週預約！可透過 Naver Map 或電話 0507-1324-2813 訂位。地址：首爾麻浦區弘益路5內街24，2樓。",
        mapUrl: "https://www.google.com/maps/search/우화+홍대+서울",
        googleMapsEmbed:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3162.0!2d126.9245!3d37.5565!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357c98e4f0000002%3A0x7e1e1e1e1e1e1e1e!2sHongdae%2C+Seoul!5e0!3m2!1szh-TW!2skr!4v1",
        tags: ["頂級韓牛", "生日慶祝", "代烤服務", "中文菜單"],
        icon: "🥩",
        restaurants: [],
      },
    ],
  },
  // ─────────────────────────────────────────────
  // DAY 4 — 6/16 南大門・東大門・亂打秀
  // ─────────────────────────────────────────────
  {
    day: 4,
    date: "2026年6月16日",
    dateShort: "6/16",
    weekday: "星期二",
    city: "首爾",
    theme: "南大門市場・東大門・明洞亂打秀",
    emoji: "🎭",
    attractions: [
      {
        id: "namdaemun-market",
        name: "Namdaemun Market Seoul",
        nameCn: "南大門市場（童裝零售 + 地道小食）",
        time: "11:00",
        duration: "約2小時",
        description:
          "首爾最大的傳統市場，有超過 10,000 間店舖。南大門童裝區是香港家長必逛的地方，價格實惠、款式多樣。市場內亦有著名的地道小食：魚糕、糯米糕、炸雞丁、刀削麵等，長者會喜歡這裡的熱鬧氛圍。",
        tips: "💡 南大門市場童裝區在 5-6 號商團附近，可購買實用童裝及小物。市場內有小吃攤，邊逛邊吃最地道。",
        mapUrl: "https://www.google.com/maps/search/Namdaemun+Market+Seoul",
        googleMapsEmbed:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3162.5!2d126.9760!3d37.5598!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357ca2d3e0000010%3A0x7e1e1e1e1e1e1e1e!2sNamdaemun+Market!5e0!3m2!1szh-TW!2skr!4v1",
        tags: ["傳統市場", "童裝", "小食", "長者友善"],
        icon: "👗",
        restaurants: [
          {
            name: "Namdaemun Market Kalguksu",
            nameCn: "南大門市場刀削麵",
            type: "地道小食",
            priceRange: "₩7,000–10,000/人",
            note: "市場內著名刀削麵、魚糕、糯米糕，地道味道最正宗",
            mapUrl: "https://www.google.com/maps/search/남대문시장+칼국수+서울",
          },
        ],
      },
      {
        id: "shinmikyung-lunch",
        name: "Shin Mi Kyung Dakgalbi Hongdae",
        nameCn: "【申美京(신미경)弘大辣炒雞排】或【柳氏家辣炒雞排 明洞/東大門店】（午餐）",
        time: "13:00",
        duration: "約1小時",
        description:
          "韓國著名辣炒雞排（닭갈비）餐廳。申美京弘大店是網絡人氣極高的專門店，柳氏家則在明洞及東大門均有分店。雞肉鮮嫩、醬料香辣，可選小辣或不辣。小朋友和長者均適合。",
        tips: "💡 辣炒雞排可選辣度，長者選小辣或不辣。建議提前預約或早點到達。",
        mapUrl: "https://www.google.com/maps/search/신미경+닭갈비+홍대+서울",
        googleMapsEmbed:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3162.0!2d126.9245!3d37.5565!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357c98e4f0000005%3A0x7e1e1e1e1e1e1e1e!2sHongdae%2C+Seoul!5e0!3m2!1szh-TW!2skr!4v1",
        tags: ["午餐", "辣炒雞排", "韓式美食"],
        icon: "🍗",
        restaurants: [
          {
            name: "Shin Mi Kyung Dakgalbi Hongdae",
            nameCn: "申美京弘大辣炒雞排",
            type: "辣炒雞排",
            priceRange: "₩12,000–18,000/人",
            note: "網絡人氣極高，雞肉鮮嫩，可選小辣或不辣",
            mapUrl: "https://www.google.com/maps/search/신미경+닭갈비+홍대+서울",
          },
          {
            name: "Yussi Family Dakgalbi Myeongdong",
            nameCn: "柳氏家辣炒雞排 明洞/東大門店",
            type: "辣炒雞排",
            priceRange: "₩12,000–18,000/人",
            note: "明洞及東大門均有分店，方便下午行程安排",
            mapUrl: "https://www.google.com/maps/search/유씨가+닭갈비+명동+서울",
          },
        ],
      },
      {
        id: "dongdaemun-doota",
        name: "Doota Mall Dongdaemun Seoul",
        nameCn: "前往東大門 — 青少年去 Doota (斗塔) 或明洞附近購物",
        time: "14:30",
        duration: "約2.5小時",
        description:
          "青少年可前往東大門的 Doota（斗塔）購物中心，或在明洞附近自由購物。Doota 內有各大韓國潮流品牌及設計師品牌，是韓國青少年最愛的購物地點。長者可在附近咖啡廳休息或在明洞商圈散步，等候青少年購物完畢。",
        tips: "💡 Doota 地址：東大門歷史文化公園站附近，距南大門市場乘地鐵約 10 分鐘。長者可在明洞商圈散步或在咖啡廳休息。",
        mapUrl: "https://www.google.com/maps/search/Doota+Mall+Dongdaemun+Seoul",
        googleMapsEmbed:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3162.0!2d127.0090!3d37.5660!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357ca2d3e0000020%3A0x7e1e1e1e1e1e1e1e!2sDoota+Mall!5e0!3m2!1szh-TW!2skr!4v1",
        tags: ["購物", "青少年", "潮流服飾", "明洞"],
        icon: "🛍️",
        restaurants: [],
      },
      {
        id: "wonddang-pork-soup",
        name: "Wonddang Gamjatang Myeongdong Seoul",
        nameCn: "【元堂脊骨土豆湯 明洞店】（晚餐）",
        time: "18:00",
        duration: "約1小時",
        description:
          "脊骨土豆湯（감자탕）是韓國家庭常備的居家料理，以豬脊骨配小地瓜慢燉成湯頭濃郁、肉質軟嫩。元堂明洞店是首爾著名的脊骨湯專門店，長者非常喜歡這類湯頭溫熱滋補的食物。",
        tips: "💡 脊骨湯骨少、肉質軟嫩，長者特別適合。可加點白飯或冷麵。",
        mapUrl: "https://www.google.com/maps/search/원당감자탕+명동+서울",
        googleMapsEmbed:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3162.5!2d126.9855!3d37.5636!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357ca2d3e0000030%3A0x7e1e1e1e1e1e1e1e!2sMyeongdong%2C+Seoul!5e0!3m2!1szh-TW!2skr!4v1",
        tags: ["晚餐", "脊骨湯", "長者友善", "滋補"],
        icon: "🍲",
        restaurants: [
          {
            name: "Wonddang Gamjatang Myeongdong",
            nameCn: "元堂脊骨土豆湯 明洞店",
            type: "脊骨土豆湯",
            priceRange: "₩12,000–20,000/人",
            note: "湯頭濃郁、肉質軟嫩，長者特別適合，可加點白飯或冷麵",
            mapUrl: "https://www.google.com/maps/search/원당감자탕+명동+서울",
          },
        ],
      },
      {
        id: "nanta-show",
        name: "NANTA Show Myeongdong Theatre",
        nameCn: "【明洞亂打秀 (NANTA)】表演 8pm",
        time: "20:00",
        duration: "約1小時",
        description:
          "韓國最著名的非語言打擊樂表演，以廚房為背景，用鍋碗、砧板、刀具等廚房工具表演音樂。無語言障礙，全家大小都能歡笑。表演時長約 1 小時，明洞專場在晚餐後步行可達。",
        tips: "💡 建議提前在 KKday 或 Klook 購買票券，可省去現場排隊。座位建議選擇前排或中排，視野最佳。",
        mapUrl: "https://www.google.com/maps/search/NANTA+Theatre+Myeongdong+Seoul",
        googleMapsEmbed:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3162.5!2d126.9855!3d37.5636!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357ca2d3e0000040%3A0x7e1e1e1e1e1e1e1e!2sMyeongdong%2C+Seoul!5e0!3m2!1szh-TW!2skr!4v1",
        tags: ["表演", "亂打秀", "全家適合", "明洞"],
        icon: "🎭",
        restaurants: [],
      },
    ],
  },
  // ─────────────────────────────────────────────
  // DAY 5 — 6/17 移動日：首爾→濟州
  // ─────────────────────────────────────────────
  {
    day: 5,
    date: "2026年6月17日",
    dateShort: "6/17",
    weekday: "星期三",
    city: "移動",
    theme: "首爾 → 濟州移動日",
    emoji: "🛫",
    attractions: [
      {
        id: "yeonnam-morning",
        name: "Yeonnam-dong Brunch",
        nameCn: "延南洞悠閒早午餐",
        time: "11:00",
        duration: "約1.5小時",
        description:
          "今日為移動日，上午可悠閒起床，在延南洞周邊享用早午餐。延南洞有多間特色早午餐店及咖啡廳，是首爾最受歡迎的悠閒早午餐地區。享用完畢後整理行李，準備出發前往金浦機場。",
        tips: "💡 延南洞早午餐推薦附近的特色咖啡廳。用餐後約 13:45 出發前往金浦機場。",
        mapUrl: "https://www.google.com/maps/search/연남동+브런치+서울",
        googleMapsEmbed:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3162.0!2d126.9245!3d37.5665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357c98e4f6a0a0a1%3A0x7e1e1e1e1e1e1e1e!2sYeonnam-dong%2C+Seoul!5e0!3m2!1szh-TW!2skr!4v1",
        tags: ["早午餐", "悠閒", "延南洞"],
        icon: "☕",
        restaurants: [
          {
            name: "Yeonnam-dong Brunch Cafe",
            nameCn: "延南洞特色早午餐",
            type: "早午餐",
            priceRange: "₩12,000–18,000/人",
            note: "延南洞有多間特色早午餐店，悠閒享用後再出發",
            mapUrl: "https://www.google.com/maps/search/연남동+브런치카페+서울",
          },
        ],
      },
      {
        id: "gimpo-to-jeju",
        name: "Gimpo International Airport Seoul",
        nameCn: "13:45 弘大出發 ➡️ 金浦機場 ➡️ 濟州 KE1165",
        time: "13:45出發",
        duration: "航程約1小時",
        description:
          "13:45 從弘大住宿出發，包車前往金浦機場（GMP），車程約 20–30 分鐘，預計 14:15 抵達。搭乘 KE1165 航班，17:50 抵達濟州機場。抵達後由包車接送至朝天邑住宿地（Seonheullam 1-gil, Jochon-eup），車程約 40 分鐘。",
        tips: "💡 金浦機場比仁川機場小很多，辦理登機手續更快捷。13:45 出發時間充裕，無需擔心趕機。抵達濟州後安排海鮮晚餐。",
        mapUrl: "https://www.google.com/maps/search/Gimpo+International+Airport+Seoul",
        googleMapsEmbed:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3162.0!2d126.8012!3d37.5583!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357c9e4f0000001%3A0x7e1e1e1e1e1e1e1e!2sGimpo+International+Airport!5e0!3m2!1szh-TW!2skr!4v1",
        tags: ["交通", "機場", "移動日"],
        icon: "✈️",
        restaurants: [
          {
            name: "Jeju Seafood Restaurant Hamdeok",
            nameCn: "咸德海灘海鮮餐廳（抵達後晚餐）",
            type: "濟州海鮮",
            priceRange: "₩20,000–35,000/人",
            note: "抵達濟州後的第一頓晚餐，品嚐新鮮濟州海鮮",
            mapUrl: "https://www.google.com/maps/search/함덕+해산물+제주",
          },
        ],
      },
    ],
  },
  // ─────────────────────────────────────────────
  // DAY 6 — 6/18 Maze Land・咸德海灘
  // ─────────────────────────────────────────────
  {
    day: 6,
    date: "2026年6月18日",
    dateShort: "6/18",
    weekday: "星期四",
    city: "濟州",
    theme: "Maze Land 迷宮公園・咸德海灘",
    emoji: "🌊",
    attractions: [
      {
        id: "maze-land",
        name: "Jeju Maze Land",
        nameCn: "Maze Land 濟州迷宮公園",
        time: "11:30",
        duration: "約2小時",
        description:
          "世界最長的玄武岩石造迷宮（5.3km），由濟州特有的黑色火山岩石牆砌成，充滿神秘感。步道平坦，長者可按自己步伐慢慢探索，青少年可挑戰解謎。園內亦設有室內博物館及兒童遊樂設施，3歲幼童可在室內區域玩耍。",
        tips: "💡 門票約₩3,000/成人，₩2,000/幼童。迷宮步道平坦，長者可輕鬆行走。建議穿著舒適的步行鞋。",
        mapUrl: "https://www.google.com/maps/search/Jeju+Maze+Land+제주미로공원",
        googleMapsEmbed:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3328.0!2d126.7282!3d33.4572!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x350d5b8f0000001%3A0x7e1e1e1e1e1e1e1e!2sJeju+Maze+Land!5e0!3m2!1szh-TW!2skr!4v1",
        tags: ["迷宮", "戶外", "長者友善", "幼童友善", "青少年"],
        icon: "🌿",
        restaurants: [
          {
            name: "Maze Land Cafe",
            nameCn: "Maze Land 園內咖啡廳",
            type: "輕食飲品",
            priceRange: "₩5,000–12,000/人",
            note: "園內有咖啡廳，可在此休息補充體力",
            mapUrl: "https://www.google.com/maps/search/Jeju+Maze+Land+제주미로공원",
          },
        ],
      },
      {
        id: "hamdeok-beach",
        name: "Hamdeok Beach Jeju",
        nameCn: "咸德海灘",
        time: "15:30",
        duration: "約2小時",
        description:
          "濟州島最美麗的海灘之一，以水淺浪緩、沙質細緻聞名，是3歲幼童玩沙踏浪的絕佳安全海域。海灘周邊有多間特色咖啡廳，長者可在此喝咖啡欣賞海景。海灘距離住宿地僅 15–20 分鐘車程，非常方便。",
        tips: "💡 推薦在海灘旁的 Cafe Delmoondo（카페 델문도）喝咖啡看海景，是濟州著名打卡咖啡廳。",
        mapUrl: "https://www.google.com/maps/search/Hamdeok+Beach+Jeju",
        googleMapsEmbed:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3328.0!2d126.8685!3d33.5432!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x350d5b8f0000002%3A0x7e1e1e1e1e1e1e1e!2sHamdeok+Beach!5e0!3m2!1szh-TW!2skr!4v1",
        tags: ["海灘", "幼童友善", "長者友善", "咖啡廳"],
        icon: "🏖️",
        restaurants: [
          {
            name: "Cafe Delmoondo Hamdeok",
            nameCn: "카페 델문도（咸德海灘咖啡廳）",
            type: "咖啡廳",
            priceRange: "₩8,000–15,000/人",
            note: "濟州著名海景咖啡廳，長者可在此休息喝咖啡",
            mapUrl: "https://www.google.com/maps/search/카페+델문도+함덕+제주",
          },
          {
            name: "Hamdeok Seafood Restaurant",
            nameCn: "咸德海鮮餐廳",
            type: "濟州海鮮",
            priceRange: "₩20,000–40,000/人",
            note: "新鮮濟州海鮮，生魚片、海鮮鍋，晚餐推薦",
            mapUrl: "https://www.google.com/maps/search/함덕+해산물식당+제주",
          },
        ],
      },
    ],
  },
  // ─────────────────────────────────────────────
  // DAY 7 — 6/19 Aqua Planet・城山日出峰
  // ─────────────────────────────────────────────
  {
    day: 7,
    date: "2026年6月19日",
    dateShort: "6/19",
    weekday: "星期五",
    city: "濟州",
    theme: "Aqua Planet・城山日出峰",
    emoji: "🌋",
    attractions: [
      {
        id: "aqua-planet",
        name: "Aqua Planet Jeju",
        nameCn: "Aqua Planet 濟州水族館",
        time: "11:30",
        duration: "約2小時",
        description:
          "亞洲最大規模的水族館之一，全室內冷氣環境，完全不受天氣影響。館內有超過 48,000 種海洋生物，設有大型水槽與海洋生物表演（白鯨、海豹等）。地面平坦無障礙，適合長者與幼童輕鬆參觀。",
        tips: "💡 門票約₩39,800/成人，₩29,800/幼童。建議提前在 KKday 或 Klook 購票，可享折扣。",
        mapUrl: "https://www.google.com/maps/search/Aqua+Planet+Jeju+아쿠아플라넷제주",
        googleMapsEmbed:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3329.0!2d126.9282!3d33.4890!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x350d5b8f0000003%3A0x7e1e1e1e1e1e1e1e!2sAqua+Planet+Jeju!5e0!3m2!1szh-TW!2skr!4v1",
        tags: ["室內", "水族館", "幼童友善", "長者友善", "冷氣"],
        icon: "🐋",
        restaurants: [
          {
            name: "Aqua Planet Food Court",
            nameCn: "水族館美食廣場",
            type: "多元選擇",
            priceRange: "₩10,000–18,000/人",
            note: "館內有餐廳，方便午餐後繼續參觀",
            mapUrl: "https://www.google.com/maps/search/Aqua+Planet+Jeju+아쿠아플라넷제주",
          },
          {
            name: "Seongsan Haenyeo Restaurant",
            nameCn: "城山海女餐廳",
            type: "濟州海鮮",
            priceRange: "₩15,000–30,000/人",
            note: "城山日出峰附近，品嚐海女捕撈的新鮮海產",
            mapUrl: "https://www.google.com/maps/search/성산+해녀식당+제주",
          },
        ],
      },
      {
        id: "seongsan",
        name: "Seongsan Ilchulbong Jeju",
        nameCn: "城山日出峰",
        time: "15:30",
        duration: "約1.5小時",
        description:
          "濟州島最著名的火山口景觀，被列為世界自然遺產。長者與幼童不需登頂，可在山下的免費區域散步，並觀看下午場次的海女表演（通常下午 2–4 時有表演）。若青少年體力充沛，可挑戰約 40 分鐘的登頂步道，俯瞰壯麗的火山口全景。",
        tips: "💡 山下觀景區免費，登頂票約₩5,000/成人，65歲以上長者免費。海女表演時間請現場確認。",
        mapUrl: "https://www.google.com/maps/search/Seongsan+Ilchulbong+Jeju",
        googleMapsEmbed:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3329.0!2d126.9420!3d33.4580!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x350d5b8f0000004%3A0x7e1e1e1e1e1e1e1e!2sSeongsan+Ilchulbong!5e0!3m2!1szh-TW!2skr!4v1",
        tags: ["世界遺產", "火山口", "海女表演", "長者友善（山下）"],
        icon: "🌋",
        restaurants: [
          {
            name: "Hairtail Fish Restaurant Seongsan",
            nameCn: "白帶魚料理餐廳",
            type: "濟州白帶魚",
            priceRange: "₩15,000–25,000/人",
            note: "濟州特產白帶魚，烤帶魚或燉帶魚，魚肉細緻適合長者",
            mapUrl: "https://www.google.com/maps/search/성산+갈치조림+제주",
          },
        ],
      },
    ],
  },
  // ─────────────────────────────────────────────
  // DAY 8 — 6/20 ECOLAND・9.81 Park（爸爸70大壽）
  // ─────────────────────────────────────────────
  {
    day: 8,
    date: "2026年6月20日",
    dateShort: "6/20",
    weekday: "星期六",
    city: "濟州",
    theme: "ECOLAND 森林小火車・9.81 Park",
    emoji: "🚂",
    heroNote: "🎂 爸爸70大壽快樂！",
    attractions: [
      {
        id: "ecoland",
        name: "ECOLAND Theme Park Jeju",
        nameCn: "ECOLAND 生態主題公園",
        time: "11:30",
        duration: "約2小時",
        description:
          "搭乘充滿異國風情的英式蒸汽森林小火車，輕鬆遊覽漢拏山原始林。園區分為多個主題站（水上活動區、風車區、玫瑰花園等），不需大量步行，長者與幼童可毫不費力地享受大自然的芬多精。小火車的座位舒適，非常適合長者乘坐。",
        tips: "💡 門票約₩14,000/成人，₩11,000/幼童（3歲以下免費）。建議穿著舒適，可帶防曬。",
        mapUrl: "https://www.google.com/maps/search/ECOLAND+Theme+Park+Jeju",
        googleMapsEmbed:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3328.0!2d126.8282!3d33.4572!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x350d5b8f0000005%3A0x7e1e1e1e1e1e1e1e!2sEcoland+Theme+Park!5e0!3m2!1szh-TW!2skr!4v1",
        tags: ["森林小火車", "自然", "長者友善", "幼童友善", "戶外"],
        icon: "🚂",
        restaurants: [
          {
            name: "ECOLAND Restaurant",
            nameCn: "ECOLAND 園內餐廳",
            type: "韓式定食",
            priceRange: "₩12,000–18,000/人",
            note: "園區內有餐廳，方便午餐",
            mapUrl: "https://www.google.com/maps/search/ECOLAND+Theme+Park+Jeju",
          },
        ],
      },
      {
        id: "981-park",
        name: "9.81 Park Jeju",
        nameCn: "9.81 Park 無動力賽車（青少年）",
        time: "14:30",
        duration: "約2小時",
        description:
          "全球首個無動力重力賽車主題公園，利用重力驅動的賽車沿山坡滑行，最高時速可達 40 公里。12歲與15歲的青少年絕對喜歡！不需駕照，操作簡單，刺激又安全。長者與幼童可在此休息或前往附近的小瑞士村（Swiss Village）拍照。",
        tips: "💡 門票約₩25,000/次，可多次購買。身高需達 110cm 以上方可乘坐。",
        mapUrl: "https://www.google.com/maps/search/9.81+Park+Jeju",
        googleMapsEmbed:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3328.0!2d126.4282!3d33.3572!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x350d5b8f0000006%3A0x7e1e1e1e1e1e1e1e!2s9.81+Park!5e0!3m2!1szh-TW!2skr!4v1",
        tags: ["重力賽車", "青少年", "刺激", "戶外"],
        icon: "🏎️",
        restaurants: [
          {
            name: "Jeju Black Pork BBQ Birthday Dinner",
            nameCn: "濟州黑豬肉烤肉（爸爸70大壽晚宴）",
            type: "濟州黑豬肉",
            priceRange: "₩18,000–30,000/人",
            note: "濟州最著名的特色料理，黑豬肉香氣濃郁，是爸爸70大壽的完美晚餐",
            mapUrl: "https://www.google.com/maps/search/제주+흑돼지+맛집",
          },
        ],
      },
    ],
  },
  // ─────────────────────────────────────────────
  // DAY 9 — 6/21 東門市場・返港
  // ─────────────────────────────────────────────
  {
    day: 9,
    date: "2026年6月21日",
    dateShort: "6/21",
    weekday: "星期日",
    city: "濟州",
    theme: "東門市場採買・返港",
    emoji: "🏠",
    attractions: [
      {
        id: "dongmun-market",
        name: "Dongmun Traditional Market Jeju",
        nameCn: "東門傳統市場",
        time: "13:00",
        duration: "約2小時",
        description:
          "濟州島最大且歷史最悠久的傳統市場，是採購伴手禮的最佳地點。長者可在此購買濟州特產（柑橘巧克力、濟州漢拏峰橘子、海女手信等），也可品嚐各式濟州特色小吃（魚糕、黑豬肉包子、柑橘汁等）。",
        tips: "💡 市場內有中文標示，方便香港家庭購物。建議多買柑橘巧克力和漢拏峰橘子作手信，性價比高。",
        mapUrl: "https://www.google.com/maps/search/Dongmun+Traditional+Market+Jeju",
        googleMapsEmbed:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3329.0!2d126.5282!3d33.5072!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x350d5b8f0000007%3A0x7e1e1e1e1e1e1e1e!2sDongmun+Traditional+Market!5e0!3m2!1szh-TW!2skr!4v1",
        tags: ["傳統市場", "手信購物", "長者友善", "美食"],
        icon: "🛒",
        restaurants: [
          {
            name: "Dongmun Market Food Stalls",
            nameCn: "東門市場小吃攤",
            type: "濟州傳統小吃",
            priceRange: "₩3,000–8,000/份",
            note: "魚糕、黑豬肉包子、柑橘汁，邊逛邊吃",
            mapUrl: "https://www.google.com/maps/search/동문시장+제주+먹거리",
          },
        ],
      },
      {
        id: "jeju-departure",
        name: "Jeju International Airport",
        nameCn: "濟州機場 → 返港 LJ713",
        time: "18:30",
        duration: "航程約3.5小時",
        description:
          "今日 LJ713 航班晚上 21:30 才起飛，全天時間非常充裕。下午 6:30 前往濟州國際機場，辦理登機手續。晚餐可於機場內解決。23:35 抵達香港，結束美好的家族旅行！",
        tips: "💡 建議 18:30 出發前往機場，距市區約 30 分鐘車程，時間充裕。機場有多間餐廳可用晚餐。",
        mapUrl: "https://www.google.com/maps/search/Jeju+International+Airport",
        googleMapsEmbed:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3329.0!2d126.4930!3d33.5113!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x350d5b8f0000008%3A0x7e1e1e1e1e1e1e1e!2sJeju+International+Airport!5e0!3m2!1szh-TW!2skr!4v1",
        tags: ["機場", "返港"],
        icon: "🏠",
        restaurants: [
          {
            name: "Jeju Airport Restaurants",
            nameCn: "濟州機場餐廳",
            type: "多元選擇",
            priceRange: "₩12,000–20,000/人",
            note: "機場內有多間餐廳，方便出發前用晚餐",
            mapUrl: "https://www.google.com/maps/search/Jeju+International+Airport",
          },
        ],
      },
    ],
  },
];

export const tripInfo = {
  title: "首爾 & 濟州",
  subtitle: "家族旅遊行程 2026",
  dates: "6月13日 – 6月21日",
  duration: "9天8夜",
  members: "約10人大家族",
  memberDetails: "4位長者 · 2位幼童(3歲) · 1位(12歲) · 1位(15歲) · 成年人",
  seoulHotel: "延南洞 Airbnb（弘大入口站附近）",
  jejuHotel: "朝天邑 Airbnb（咸德海灘附近）",
  heroSeoul:
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663324755488/9Qayi6vQB8iEvf5QsjVs8R/hero-seoul-T4M2VMAN5KysJuUWrbUdhZ.webp",
  heroJeju:
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663324755488/9Qayi6vQB8iEvf5QsjVs8R/hero-jeju-RKJaThsPFjgDHYKCMQvkBZ.webp",
};
