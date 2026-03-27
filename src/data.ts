import { DayData } from './types';

export const DAYS_DATA: DayData[] = [
  {
    id: 1,
    title: "抵達釜山：夜之翼",
    subtitle: "The journey begins under the coastal stars.",
    heroImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuD9Uqh3PARDFBtvWAGv9RZYmPEg-q4ZeTSLqHFcNMI0WVDNrNgYg9jT5Er-4sb3qevHnWqnoZhlj17Ii6D6bO8QnCNWy0ZUc_doSeW4f0uOHGJTZcT27HewzSdVQPrCSrMRLurEbQg69n2eOhG4d2WjQMz1CgWlu8DNaMHt5eBzE5g_BVMgSKmU4tlLpG_RshDuKwYtUOluPvdEHRiEcvcm_XoDBez0yp0v9pcV3cgPovqqSSsybKdDGeckBqdJB257YSCzZcAaEHX_",
    heroAlt: "A sleek Korean Air wide-body airplane parked on a dark tarmac at night",
    highlights: ["大韓航空 KE 班機起飛", "包車前往海雲台", "深夜暖心：豬肉湯飯"],
    timeline: [
      {
        time: "11:00",
        title: "臺中 → 桃園國際機場 (TPE)",
        description: "搭乘高鐵或接駁專車前往桃園，開啟旅程序章。",
        type: "TRANSPORT"
      },
      {
        time: "17:30",
        title: "大韓航空 KE 班機起飛",
        description: "飛往釜山金海國際機場 (PUS)，享受機上韓式服務。",
        type: "FLIGHT",
        details: ["Terminal 1 / Door 4"]
      },
      {
        time: "21:40",
        title: "包車前往 海雲台 (Haeundae)",
        description: "深夜包車直達海邊飯店，省去轉乘奔波。",
        koreanName: "해운대",
        type: "SHUTTLE"
      },
      {
        time: "22:50",
        title: "深夜暖心：豬肉湯飯",
        description: "釜山的代表美味，熱騰騰的濃郁湯頭洗去旅途疲憊。",
        koreanName: "돼지국밥",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBQKxgBa4RQI8gGllUkHubwfaiGGFbO1YiKY8EqLsNp4eXoceMjiwb10nbWxP30mtFJxBmB5qO5lKKeMqzw7q8Iui67hljwwlc8OERneE5Zt2TIUF0ZiEn7Yw7yz5ZVKhFlisnqUZT6p_0QIdlP6cSEErGer0YJkkanQKH7kjkmbbeT_GN_Ccqz9Y5NDz7wnvBeq9zmVB3s44dTyJXE1ahqynzwiPTQDhhgvsCff1KVu6x8L7GDBqFIRhccfMwvFQYkWkhfPVVNvNJY",
        type: "LATE NIGHT SNACK"
      }
    ]
  },
  {
    id: 2,
    title: "海雲台的藍色時分",
    subtitle: "從全球最高的星巴克出發，漫步冬柏島，最後在遊艇上擁抱海風與夕陽。",
    heroImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAHuNKhQIuSo76CDzelA20_hAW0qgLLNhKV224Dxntf5yLpbWtadp1z_cc6vnUbB8yJyPThY4NEyhTd4LD-OLMhYyck8XAc8K0OO8bPEJqPgQ0HjEXuKg3RxAojpPvfqrJYQarvhAWH-2uMLwVSozZ9Adz7pBdo-L3kGybNGelMdPWXTi0tsvfnHPiafQ8RhCIBiLk-YQDYngC-Mf5i201PxZsxMrFzdGP2Jef8puWMR501cbHCWAUgwirWOhJ9gswHAaCdJfed41WC",
    heroAlt: "Luxurious white yacht sailing on Haeundae sea at sunset",
    weather: {
      temp: "22°C",
      condition: "晴朗，適合出海",
      icon: "Sun"
    },
    highlights: [
      "海雲台 X the SKY 景觀導覽",
      "冬柏島燈塔散策步道",
      "夕陽遊艇私人派對感體驗"
    ],
    timeline: [
      {
        time: "10:30",
        title: "海雲台 X the SKY Starbucks",
        description: "位於 99 樓，全球最高的星巴克。一邊品啜咖啡，一邊俯瞰海雲台彎月形海岸線的絕美景致。",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDd9eTbZJmWPymAVZzObRV9OziluXhDef2BmApTPA3NydTABh7gn4RULuHeiYDbz5jxkAVOkS6i5Q3H4aHV_CirKf3cFnmat46EnjqgdlESyJdQk8nVgFZyum69MlhBgRpboY2TmezakwQM-IJJLsJy96yCsu19VIFCEC5X29GCUdJY1jRb-S1cKVW-Cm8wTGZE7PlglLrk8nkTbRtUeXp3ENBe7FtDasTYPkPauWoS8Eczkzq_KZXRbDnwDRX0s46SrlWDH4WDSRAs",
        koreanName: "해운대 엑스더ス카이",
        type: "景點"
      },
      {
        time: "12:00",
        title: "冬柏島海岸散步道",
        description: "沿著棧道漫步，經過著名的美人魚像與燈塔。這裡能拍到 Gwangandaegyo 廣安大橋的最佳角度。",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAv8INp1aPhOXdFfSH9LkgcAbw5jui8ZlnSZm-3dXc53aBvutf6p4pNxLRqEMMSZnvH_QI7YFtEciF1Q3dK_r6acTJ8DFbgOm9V_7COt6hLNiknQQEmYdnlA_kj8_1G6o2t4E5RXFeCvzGWjBNv4G9ZSmkEnYQiWXnLExDVDHU9hT7zffYBvGCIMNgIMpUyx4M2HagZfpcd4_K_OQmPStORvyBE7beDpV9-Cun_ADpQ8WcKkkyJf5JHc18m6ji34s3CVv445tnkxyXe",
        type: "景點"
      },
      {
        time: "14:00",
        title: "海理團路 (Haeridan-gil) 文青街區",
        description: "由舊鐵道宿舍改建的文青聚落，充滿個性的獨立書店、藝廊與手作工作室。",
        koreanName: "해리단길",
        tags: ["選物店", "下午茶"],
        type: "景點"
      },
      {
        time: "17:00",
        title: "Sunset Yacht Experience 遊艇夕陽巡航",
        description: "包含香檳、點心，以及專業的夕陽航拍服務。航行時間約 60 分鐘。",
        isHighlight: true,
        type: "景點"
      },
      {
        time: "19:30",
        title: "釜山必吃 BBQ 晚宴",
        description: "與朋友們會合後，展開韓式炸雞三選一爭霸：",
        options: [
          { name: "味贊王鹽烤肉", description: "厚切豬五花極品，專業店員代烤。肉汁飽滿，配上生菜與大蒜極度銷魂。", koreanName: "맛찬들왕소금구이" },
          { name: "伍班長烤肉", description: "海雲台名店，炭火香氣濃厚。周邊的雞蛋捲也是必點亮點。", koreanName: "오반장" }
        ],
        type: "美食"
      }
    ]
  },
  {
    id: 3,
    title: "速度與海：廣安里之約",
    subtitle: "體驗奧西利亞站旁的斜坡滑車，俯瞰機張郡壯闊的海景。",
    heroImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuB2wc0B1kENxJhKn84TnBaMWaGFmAZaUS2q_-UJLZqq3jpp_DeQwLoXXoKkfxdPqVQJshJMo5h9Kep-iV_gy5rl1M5ey1Xa8g2csq8Ov-byePXMojiQ_QCOIbKmAfyN-QqBF1RRLCTPmS3qgusnRfEXwynUMcEfKeZb9OLPHVZUiek99pAzde3TfwNWg6VwWmTP3jlujAadVWuwOW5DGiSXk_w-dqzfsw-6juqFcQVm3TxLg9RYodd4KfhfqVW5Yiddk2K-X-sLAqpi",
    heroAlt: "Skyline Luge carts racing down a winding track with panoramic ocean views",
    highlights: ["Skyline Luge 釜山", "廣安里海邊咖啡廳", "深夜炸雞宵夜派對"],
    timeline: [
      {
        time: "10:30",
        title: "Skyline Luge 釜山",
        description: "體驗奧西利亞站旁的斜坡滑車，俯瞰機張郡壯闊的海景，感受速度與海風的交織。",
        koreanName: "스카이라인 루지 부산",
        type: "景點"
      },
      {
        time: "13:00",
        title: "廣安里海邊咖啡廳",
        description: "挑選一家面對廣安大橋的選物店咖啡廳，在窗邊享受午後的慢時光。",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDmfIEw9wz1MYcnxU47fMRMOM7kcS6KvNuLDqHZ7sbziB395Oclk97n8HEu9Ao_e9ggoGyesmNPBilnextPkjIa4p_Xfa4GoVZctyMeZ1OXbeyRIQS6U4s4rwXsHg8pRCAqrFRaQFgjvis_GeYcydwyIWa6EAhFraL7ZTYZsZ6m2Y-BHi2u47XfdbQcBMfRjOC-PxMq-pxFxCnbsSpWYDWOXYSNe91bip-GwRObubC2Zo4cjIycH2ikiLcDO51tO6hWZ5yb-prZ7ftp",
        type: "美食"
      },
      {
        time: "18:00",
        title: "海雲台市場：古思來魚板",
        description: "必嚐釜山最具代表性的魚板店，多樣口味令人驚艷，適合外帶回飯店或現場享用。",
        koreanName: "고래사어묵 해운대점",
        type: "美食"
      },
      {
        time: "22:30",
        title: "深夜炸雞宵夜派對",
        description: "與朋友們會合後，展開韓式炸雞三選一爭霸：",
        tags: ["橋村 (Kyochon)", "60th (60계치킨)", "Puradak (푸라닭)"],
        type: "聚會"
      }
    ]
  },
  {
    id: 4,
    title: "水療與極致購物之旅",
    subtitle: "Centum City & Haeundae District",
    heroImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAF3Vsk9SV3iGgnzMKoA0-Kh7B6rI83MGuZV6yCxCK0NQCi5fqKhLRK3NTHxNKvAe3E2k5lFeNGWHDQizOrFc7v7z5tZOu8oNPxDxgiz4Ui4Dy8HpvcBAOFw5dtqIab_gkbCcQ0yECOSTE0clgvR8cXpzJtpQeNbkJSo75UaJJC0VwxLG2KOjtGJmhl_0a0udMT7mInQcSQ1UHxcghwvDzgoINk7rvWLPRFToA_F5qgfHUm05lwxtNIovWvChwMVum67wC02dTVoBsL",
    heroAlt: "luxury indoor spa pool with turquoise water",
    highlights: ["電影殿堂 Cinema Center", "新世界百貨 Centum City", "Spa Land Centum City"],
    timeline: [
      {
        time: "10:30 AM",
        title: "電影殿堂 Cinema Center",
        description: "釜山國際電影節的主會場，欣賞其榮獲金氏世界紀錄的巨大懸臂屋頂結構，感受這座城市的藝術建築魅力。",
        koreanName: "영화의전당",
        type: "景點"
      },
      {
        time: "11:30 AM",
        title: "新世界百貨 Centum City",
        description: "全球最大規模的百貨公司，結合了購物、娛樂、滑冰場與藝廊。在此享受午餐並體驗免稅購物的樂趣。",
        koreanName: "신세계백화점",
        tags: ["#全球最大", "#免稅購物", "#美食街"],
        type: "景點"
      },
      {
        time: "02:30 PM",
        title: "Spa Land Centum City",
        description: "「釜山最頂級的汗蒸幕體驗，擁有22個溫泉池與13種不同主題的汗蒸房。」",
        koreanName: "스파랜드",
        isHighlight: true,
        type: "景點"
      },
      {
        time: "06:00 PM",
        title: "海雲台市場 & 韓式烤肉",
        description: "漫步海雲台傳統市場，尋找最具在地風味的烤韓牛或烤五花肉。餐後可步行至沙灘散步欣賞夜景。",
        koreanName: "해운대시장",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDmOIa_9bagbfQ1vHF8BN8jFnRvCF1lWshNTke4eU0kqTQ6uvHgc4DzSVd4uypcEyVj4u88WlOf9_Nv6WZtUREQNeSPmQ27-Dy4RtQRvEJBWAW6M39EmjfSu4SmuKl8vKlf_cvC2dho38KmrdRajQ79ikmd1KhQGRoHgetyJLl6Uq9QkiyqkwGE1g1ru2_5V0X7gIq0tYQseCuo4pinv0OVsSdxQhmCkX_3FJnKyDGpQT966RmW3EdDwr0GDD4kQeD3BBEb77kCz8Rt",
        type: "美食"
      }
    ]
  },
  {
    id: 5,
    title: "天空膠囊與南浦洞漫遊",
    subtitle: "海岸列車與傳統市場的感性對話",
    heroImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuCdazwxePi_iv6i9GNMpR9qmhRN9RO4TaiMY8WFvsU2OxWt9WNRBF8U5urcK7PYA8rZHfwzd7toDMURhd0gHYtTwM0ubWHeY0tToiIXIBtvpLpSB7tf78iFg30BwGsJbn3bm0DBEPVhBfJ0wVRc9PKpIooRvWfiIhRTh6h7-aliiNsECcZqITNd7js5gntm133-_jRbx4qpqvoZfWXenTbnARVnpgVNEy2RE1t0mljoOzpPpTlMt0wWHY3yLQlRDc0-rHW3W0LG2qDo",
    heroAlt: "Vibrant primary-colored Haeundae Sky Capsules moving slowly along a coastal rail track",
    highlights: ["海雲台天空膠囊", "青沙浦散策", "南浦洞 / BIFF 廣場"],
    timeline: [
      {
        time: "11:30",
        title: "海雲台天空膠囊 (尾浦 ➔ 青沙浦)",
        description: "搭乘可愛的復古彩色小火車，在高空軌道上近距離俯瞰釜山絕美海岸線。建議預約海景側班次。",
        koreanName: "해운대 스카이캡슐",
        type: "景點"
      },
      {
        time: "12:00",
        title: "青沙浦散策 (紅白燈塔)",
        description: "散步至著名的雙子燈塔，感受漁村與現代鐵道的交織美景。這裡是著名的「灌籃高手」平交道釜山版場景。",
        koreanName: "청사포",
        tags: ["拍照點", "海風"],
        type: "景點"
      },
      {
        time: "15:30",
        title: "海岸列車回程",
        description: "搭乘海岸列車 (Beach Train) 返回尾浦，體驗不同於膠囊小火車的寬廣視角。",
        type: "景點"
      },
      {
        time: "17:30",
        title: "GnB Hotel Nampo 入住",
        description: "轉移至熱鬧的南浦洞區，方便接下來的夜晚行程與購物。飯店位置極佳，步行即可達市場。",
        koreanName: "GnB 호텔 남포",
        type: "住宿"
      },
      {
        time: "18:30",
        title: "南浦洞 / BIFF 廣場 / 國際市場",
        description: "沉浸在釜山最豐富的在地市集中。必吃名單：糖餅、辣炒年糕、拌粉條。",
        tags: ["BIFF 광장", "국제시장"],
        type: "美食與購物"
      }
    ]
  },
  {
    id: 6,
    title: "包車一日遊：甘川與海岸線",
    subtitle: "2024.10.24 Thursday",
    heroImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuA-iORXLAXN46M_2Y-r1EPSDVd-hsVlIndI1F4yOuDcMnNDxXTzCBg_F4d0LxMgCHayXMgndg9EgWpHg-6VQ-mdfX0KQY-tRLMmU7uuQj86U8037FAwC6R-Ki_7Y43Gp3ozaznu-OMDMVFLCjkPnjOh4v4PbDcExQuADQ5eLU5jEmKALeP9ZTT-YEuXNRT8vgvLJQ4KxW_liekZURBQd0b-rsVhV1MWyaqmU-JykoCr6a17F24FxPJQPq5ouiaQcME1vQFIQ0-3Csyl",
    heroAlt: "vibrant panoramic view of Gamcheon Culture Village",
    highlights: ["甘川洞文化村", "松島天空步道", "白淺灘文化村"],
    timeline: [
      {
        time: "10:00",
        title: "甘川洞文化村",
        description: "探索「韓國的聖托里尼」，穿梭在色彩繽紛的小屋巷弄中，尋找小王子與狐狸的身影。",
        koreanName: "감천문화마을",
        type: "景點"
      },
      {
        time: "11:50",
        title: "松島天空步道 (Skywalk)",
        description: "漫步於蜿蜒在海面上的透明步道，感受腳下波濤湧動的刺激感。",
        type: "景點"
      },
      {
        time: "12:20",
        title: "松島海上纜車",
        description: "搭乘水晶車廂跨越海灣，從高空俯瞰松島海灘與影島的絕美景致。",
        type: "景點"
      },
      {
        time: "14:50",
        title: "白淺灘文化村",
        description: "曾是韓戰難民的避難所，如今轉型為藝術村。緊鄰懸崖的海岸步道，每一處轉角都是絕佳的攝影位。",
        koreanName: "흰여울문화마을",
        type: "景點"
      },
      {
        time: "20:30",
        title: "明誠一隻雞",
        description: "釜山站周邊人氣美食，暖胃首選。",
        koreanName: "명성닭한마리",
        type: "美食"
      }
    ]
  },
  {
    id: 7,
    title: "西面：潮流之眼",
    subtitle: "探索釜山最繁忙的十字路口，感受這座城市流動的時尚動脈。",
    heroImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuCoopmcgL6FmRAPvd1w9XtxNGEMlhcJjtkphKT2WJIJrv4rdOWYz-Hvk73rzYsvms3BalS32fnqI9R2wCrrjqXE-zKFnMg97IdVnuIpdoWkMJ0W4RNz5is8ZpF1vlXtiyKbef8y3vmusr1CHKC6pvS3ZzN1ctsX4CBvVpYwLKEkHYOMhXvF68zfz-YG0eFaYe9D6oX0nYq9IvaVisr2CATzKw9R-k0VRn0NM6c5KeZ1OXS1bQZFF2qsjLRyLS5sIl7JonZoEcTnE4w8",
    heroAlt: "vibrant neon lights and youthful crowds walking through the busy streets of Seomyeon",
    highlights: ["西面地下街", "田浦咖啡街", "百年鐵鍋炸雞"],
    timeline: [
      {
        time: "10:30",
        title: "西面地下街與購物中心",
        description: "朝聖韓國人氣品牌 Matin Kim 與 Mardi Mercredi，在此盡情探索最新韓系穿搭美學。",
        koreanName: "서면지하상가",
        tags: ["時尚", "免稅"],
        type: "景點"
      },
      {
        time: "17:30",
        title: "田浦咖啡街",
        description: "舊工業區轉型的文青聚落，每一間咖啡廳都有著獨特的建築語言與迷人香氣。",
        koreanName: "전포카페거리",
        type: "景點"
      },
      {
        time: "19:00",
        title: "西面美食盛宴",
        description: "頂級韓牛與在地燒烤，或是必吃章魚蝦子肥腸鍋。",
        options: [
          { name: "83 Haechi 烤肉", description: "頂級韓牛與在地燒烤", koreanName: "83해치" },
          { name: "螞蟻家 Geamijip", description: "釜山必吃章魚蝦子肥腸鍋", koreanName: "개미집" }
        ],
        type: "美食"
      },
      {
        time: "21:00",
        title: "百年鐵鍋炸雞",
        description: "傳統大鐵鍋炸出的極致香脆，搭配清爽的啤酒，為這一天畫下完美的句點。",
        koreanName: "거인통닭",
        type: "美食"
      }
    ]
  },
  {
    id: 8,
    title: "再會，釜山",
    subtitle: "Bupyeong Gukje Market & Departure",
    heroImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDCiYTBWoekzyUsObaV6OYqPUGLSUuuD4yWE5MvSgNKvXKn6mBcjX35zqfsY500ITVth92USZgifPpnUS-QLQXysVPiwRr1Xd2rqrMeFGmLhGYekPZX9bP12CNKUec5mL7Eq6HqnV9GlnNQgSnWgRuO6oebVnYE5qkmmskcd_QyPzVNcqzlzGWSPTGC4DsMyAxcVni2YiW0v0JWlhDqonwWWcUix2xlv4SuCL_f2Aq2sy1bnidoM-eGzVo6UXfWA00XvKc25I1H_FG8",
    heroAlt: "Vibrant traditional Korean street market scene at Bupyeong Gukje Market",
    highlights: ["南浦、國際市場、富平市場", "辦理退稅手續", "大韓航空 KE 返程"],
    reminders: [
      "確認護照、登機證與退稅單據是否齊全。",
      "富平市場攤位多不收信用卡，建議保留最後的現金。",
      "行動電源與鋰電池需隨身攜帶，不可託運。"
    ],
    timeline: [
      {
        time: "11:30",
        title: "南浦、國際市場、富平市場",
        description: "最後的採購時光，品嚐富平市場的街頭小吃，購買伴手禮與韓國香油。",
        type: "美食與購物"
      },
      {
        time: "15:20",
        title: "前往金海國際機場 (PUS)",
        description: "搭乘機場巴士或計程車預留充裕時間。",
        type: "TRANSPORT"
      },
      {
        time: "16:30",
        title: "辦理退稅手續",
        description: "前往 Tax Refund 櫃台或自助機器處理。",
        type: "景點"
      },
      {
        time: "20:00",
        title: "大韓航空 KE 返程",
        description: "預計於 22:30 抵達台中國際機場",
        type: "FLIGHT"
      }
    ]
  }
];
