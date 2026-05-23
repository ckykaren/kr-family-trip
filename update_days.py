#!/usr/bin/env python3
"""Script to update Day 4 and Day 5 itinerary data."""

with open('client/src/data/itinerary.ts', 'r', encoding='utf-8') as f:
    content = f.read()

# ============================================================
# DAY 4 REPLACEMENT
# ============================================================
day4_start = content.find("    day: 4,\n    date: \"2026年6月16日\"")
day5_start = content.find("    day: 5,\n    date: \"2026年6月17日\"")
block4_start = content.rfind("  {\n", 0, day4_start)
block4_end = content.rfind("  },\n", 0, day5_start) + len("  },\n")

day4_new = """  {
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
        name: "Namdaemun Market",
        nameCn: "南大門市場（童裝零售 + 地道小食）",
        time: "11:00",
        duration: "約2小時",
        description:
          "首爾最大的傳統市場，有超過 10,000 間店舖。南大門童裝區是香港家長必逛的地方，價格實惠、款式多樣。市場內亦有著名的地道小食：魚糕、糯米糕、炸雞丁、刀削麵等，長者會喜歡這裡的熱鬧氛圍。",
        tips: "💡 南大門市場幼童童裝區在 5-6 號商團附近，可購買實用童裝及小物。市場內有小吃攤，邊逛邊吃最地道。",
        mapUrl: "https://maps.app.goo.gl/남대문시장",
        googleMapsEmbed:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3162.5!2d126.9760!3d37.5598!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357ca2d3e0000010%3A0x1!2sNamdaemun+Market!5e0!3m2!1szh-TW!2skr!4v1",
        tags: ["傳統市場", "童裝", "小食", "長者友善"],
        icon: "👗",
        restaurants: [
          {
            name: "Namdaemun Market Kalguksu",
            nameCn: "南大門市場刀削麵",
            type: "地道小食",
            priceRange: "₩7,000–10,000/人",
            note: "市場內著名刀削麵、魚糕、糯米糕，地道味道最正宗",
            mapUrl: "https://maps.app.goo.gl/남대문시장칼국수",
          },
        ],
      },
      {
        id: "shinmikyung-lunch",
        name: "Shin Mi Kyung Dakgalbi / Yussi Family Dakgalbi",
        nameCn: "【申美京(신미경)弘大辣炒雞排】或【柳氏家辣炒雞排 明洞/東大門店】（午餐）",
        time: "13:00",
        duration: "約1小時",
        description:
          "韓國著名辣炒雞排（닭갈비）餐廳。申美京弘大店是網絡人氣極高的專門店，柳氏家則在明洞及東大門均有分店。雞肉鮮嫩、醬料香辣，可選小辣或不辣。小朋友和長者均適合。",
        tips: "💡 辣炒雞排可選辣度，長者選小辣或不辣。建議提前預約或早點到達。",
        mapUrl: "https://maps.app.goo.gl/신미경닭갈비홍대",
        googleMapsEmbed:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3162.0!2d126.9245!3d37.5565!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357c98e4f0000005%3A0x1!2sShin+Mi+Kyung+Dakgalbi!5e0!3m2!1szh-TW!2skr!4v1",
        tags: ["午餐", "辣炒雞排", "韓式美食"],
        icon: "🍗",
        restaurants: [
          {
            name: "Shin Mi Kyung Dakgalbi Hongdae",
            nameCn: "申美京弘大辣炒雞排",
            type: "辣炒雞排",
            priceRange: "₩12,000–18,000/人",
            note: "網絡人氣極高，雞肉鮮嫩，可選小辣或不辣",
            mapUrl: "https://maps.app.goo.gl/신미경닭갈비홍대",
          },
          {
            name: "Yussi Family Dakgalbi Myeongdong",
            nameCn: "柳氏家辣炒雞排 明洞/東大門店",
            type: "辣炒雞排",
            priceRange: "₩12,000–18,000/人",
            note: "明洞及東大門均有分店，方便下午行程安排",
            mapUrl: "https://maps.app.goo.gl/유씨가닭갈비명동",
          },
        ],
      },
      {
        id: "dongdaemun-doota",
        name: "Dongdaemun / Doota Shopping",
        nameCn: "前往東大門 — 青少年去 *Doota (斗塔)* 或明洞附近購物",
        time: "14:30",
        duration: "約2.5小時",
        description:
          "青少年可前往東大門的 Doota（斗塔）購物中心，或在明洞附近自由購物。Doota 內有各大韓國潮流品牌及設計師品牌，是韓國青少年最愛的購物地點。長者可在附近咖啡廳休息或在明洞商圈散步，等候青少年購物完畢。",
        tips: "💡 Doota 地址：東大門歷史文化公園站附近，距南大門市場乘地鐵約 10 分鐘。長者可在明洞商圈散步或在咖啡廳休息，等候青少年購物完畢。",
        mapUrl: "https://maps.app.goo.gl/두타동대문",
        googleMapsEmbed:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3162.0!2d127.0090!3d37.5660!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357ca2d3e0000020%3A0x1!2sDoota+Mall!5e0!3m2!1szh-TW!2skr!4v1",
        tags: ["購物", "青少年", "潮流服飾", "明洞"],
        icon: "🛍️",
        restaurants: [],
      },
      {
        id: "wonddang-pork-soup",
        name: "Wonddang Jokbal Gamjatang Myeongdong",
        nameCn: "【元堂脊骨土豆湯 明洞店】（晚餐）",
        time: "18:00",
        duration: "約1小時",
        description:
          "脊骨土豆湯（감자탕）是韓國家庭常備的居家料理，以豬脊骨配小地瓜慢燉成湯頭濃郁、肉質軟嫩。元堂明洞店是首爾著名的脊骨湯專門店，長者非常喜歡這類湯頭溫熱滋補的食物。湯頭濃郁、肉質軟嫩，適合全家。",
        tips: "💡 脊骨湯小骨少、肉質軟嫩，長者特別適合。可加點白飯或冷麵。",
        mapUrl: "https://maps.app.goo.gl/원당감자탕명동",
        googleMapsEmbed:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3162.5!2d126.9855!3d37.5636!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357ca2d3e0000030%3A0x1!2sMyeongdong!5e0!3m2!1szh-TW!2skr!4v1",
        tags: ["晚餐", "脊骨湯", "長者友善", "滋補"],
        icon: "🍲",
        restaurants: [
          {
            name: "Wonddang Jokbal Gamjatang Myeongdong",
            nameCn: "元堂脊骨土豆湯 明洞店",
            type: "脊骨土豆湯",
            priceRange: "₩12,000–20,000/人",
            note: "湯頭濃郁、肉質軟嫩，長者特別適合，可加點白飯或冷麵",
            mapUrl: "https://maps.app.goo.gl/원당감자탕명동",
          },
        ],
      },
      {
        id: "nanta-show",
        name: "NANTA Show Myeongdong",
        nameCn: "【明洞亂打秀 (NANTA)】表演 8pm",
        time: "20:00",
        duration: "約1小時",
        description:
          "韓國最著名的非語言打擊樂表演，以廚房為背景，用鮮少、砧板、刀具等廚房工具表演音樂。無語言障礙，全家大小都能歡笑歡快。表演時長約 1 小時，明洞專場在晚餐後步行可達。",
        tips: "💡 建議提前在 KKday 或 Klook 購買票券，可省去現場排隊。座位建議選擇前排或中排，視野最佳。",
        mapUrl: "https://maps.app.goo.gl/난타명동",
        googleMapsEmbed:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3162.5!2d126.9855!3d37.5636!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357ca2d3e0000040%3A0x1!2sNANTA+Myeongdong!5e0!3m2!1szh-TW!2skr!4v1",
        tags: ["表演", "亂打秀", "全家適合", "明洞"],
        icon: "🎭",
        restaurants: [],
      },
    ],
  },
"""

# ============================================================
# DAY 5 REPLACEMENT
# ============================================================
day5_end_marker = content.find("    day: 6,\n    date: \"2026年6月18日\"")
block5_start = content.rfind("  {\n", 0, day5_start)
block5_end = content.rfind("  },\n", 0, day5_end_marker) + len("  },\n")

day5_new = """  {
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
        name: "Yeonnam-dong Morning",
        nameCn: "延南洞悠閒早午餐",
        time: "11:00",
        duration: "約1.5小時",
        description:
          "今日為移動日，上午可悠閒起床，在延南洞周邊享用早午餐。延南洞有多間特色早午餐店及咖啡廳，是首爾最受歡迎的悠閒早午餐地區。享用完畢後整理行李，準備出發前往金浦機場。",
        tips: "💡 延南洞早午餐推薦：Yeonnam-dong Brunch 或附近的特色咖啡廳。用餐後約 13:45 出發前往金浦機場。",
        mapUrl: "https://maps.app.goo.gl/연남동",
        googleMapsEmbed:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3162.0!2d126.9245!3d37.5665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357c98e4f6a0a0a1%3A0x1!2sYeonnam-dong!5e0!3m2!1szh-TW!2skr!4v1",
        tags: ["早午餐", "悠閒", "延南洞"],
        icon: "☕",
        restaurants: [
          {
            name: "Yeonnam-dong Brunch Cafe",
            nameCn: "延南洞特色早午餐",
            type: "早午餐",
            priceRange: "₩12,000–18,000/人",
            note: "延南洞有多間特色早午餐店，悠閒享用後再出發",
            mapUrl: "https://maps.app.goo.gl/연남동",
          },
        ],
      },
      {
        id: "gimpo-to-jeju",
        name: "Gimpo Airport → Jeju KE1165",
        nameCn: "13:45 弘大出發 ➡️ 金浦機場 ➡️ 濟州",
        time: "13:45出發",
        duration: "航程約1小時",
        description:
          "13:45 從弘大住宿出發，包車前往金浦機場（GMP），車程約 20–30 分鐘，預計 14:15 抵達。搭乘 KE1165 航班（起飛時間請確認），17:50 抵達濟州機場。抵達後由包車接送至朝天邑住宿地（Seonheullam 1-gil, Jochon-eup），車程約 40 分鐘。",
        tips: "💡 金浦機場比仁川機場小很多，辦理登機手續更快捷。13:45 出發時間充裕，無需擔心趕機。抵達濟州後安排海鮮晚餐。",
        mapUrl: "https://maps.app.goo.gl/김포공항",
        googleMapsEmbed:
          "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3162.0!2d126.8012!3d37.5583!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357c9e4f0000001%3A0x1!2sGimpo+International+Airport!5e0!3m2!1szh-TW!2skr!4v1",
        tags: ["交通", "機場", "移動日"],
        icon: "✈️",
        restaurants: [
          {
            name: "Jeju Seafood Restaurant",
            nameCn: "咸德海灘海鮮餐廳（抵達後晚餐）",
            type: "濟州海鮮",
            priceRange: "₩20,000–35,000/人",
            note: "抵達濟州後的第一頓晚餐，品嚐新鮮濟州海鮮",
            mapUrl: "https://maps.app.goo.gl/함덕해수욕장",
          },
        ],
      },
    ],
  },
"""

# Apply replacements
new_content = content[:block4_start] + day4_new + content[block4_end:]

# Recalculate positions for Day 5 in the new content
day5_start2 = new_content.find("    day: 5,\n    date: \"2026年6月17日\"")
day6_start2 = new_content.find("    day: 6,\n    date: \"2026年6月18日\"")
block5_start2 = new_content.rfind("  {\n", 0, day5_start2)
block5_end2 = new_content.rfind("  },\n", 0, day6_start2) + len("  },\n")

new_content = new_content[:block5_start2] + day5_new + new_content[block5_end2:]

with open('client/src/data/itinerary.ts', 'w', encoding='utf-8') as f:
    f.write(new_content)

print("SUCCESS: Days 4 and 5 updated successfully!")
print(f"File size: {len(new_content)} chars")
