"use strict";

// Station names and station order follow the JR West route guide.
const railwayRoutes = [
  {
    id: "loop", code: "O", name: "大阪環状線", color: "#a34732",
    extent: "全周", circular: true,
    stations: [
      ["osaka", "大阪", "おおさか", ["JR京都線", "JR神戸線", "JR宝塚線"]],
      ["temma", "天満", "てんま", []],
      ["sakuranomiya", "桜ノ宮", "さくらのみや", []],
      ["kyobashi", "京橋", "きょうばし", ["JR東西線", "学研都市線", "京阪線"]],
      ["osakajokoen", "大阪城公園", "おおさかじょうこうえん", []],
      ["morinomiya", "森ノ宮", "もりのみや", ["地下鉄中央線", "地下鉄長堀鶴見緑地線"]],
      ["tamatsukuri", "玉造", "たまつくり", ["地下鉄長堀鶴見緑地線"]],
      ["tsuruhashi", "鶴橋", "つるはし", ["近鉄線", "地下鉄千日前線"]],
      ["momodani", "桃谷", "ももだに", []],
      ["teradacho", "寺田町", "てらだちょう", []],
      ["tennoji", "天王寺", "てんのうじ", ["大和路線", "阪和線", "地下鉄御堂筋線・谷町線"]],
      ["shin-imamiya", "新今宮", "しんいまみや", ["大和路線", "南海線"]],
      ["imamiya", "今宮", "いまみや", ["大和路線"]],
      ["ashiharabashi", "芦原橋", "あしはらばし", []],
      ["taisho", "大正", "たいしょう", ["地下鉄長堀鶴見緑地線"]],
      ["bentencho", "弁天町", "べんてんちょう", ["地下鉄中央線"]],
      ["nishikujo", "西九条", "にしくじょう", ["JRゆめ咲線", "阪神なんば線"]],
      ["noda", "野田", "のだ", ["地下鉄千日前線（玉川）"]],
      ["fukushima", "福島", "ふくしま", ["JR東西線（新福島）", "阪神本線"]]
    ]
  },
  {
    id: "hanwa", code: "R", name: "阪和線", color: "#a64e16",
    extent: "天王寺〜和歌山",
    stations: [
      ["tennoji", "天王寺", "てんのうじ", ["大阪環状線", "大和路線", "地下鉄御堂筋線・谷町線"]],
      ["bishoen", "美章園", "びしょうえん", []],
      ["minami-tanabe", "南田辺", "みなみたなべ", []],
      ["tsurugaoka", "鶴ケ丘", "つるがおか", []],
      ["nagai", "長居", "ながい", ["地下鉄御堂筋線"]],
      ["abikocho", "我孫子町", "あびこちょう", []],
      ["sugimotocho", "杉本町", "すぎもとちょう", []],
      ["asaka", "浅香", "あさか", []],
      ["sakaishi", "堺市", "さかいし", []],
      ["mikunigaoka", "三国ケ丘", "みくにがおか", ["南海高野線"]],
      ["mozu", "百舌鳥", "もず", []],
      ["uenoshiba", "上野芝", "うえのしば", []],
      ["tsukuno", "津久野", "つくの", []],
      ["otori", "鳳", "おおとり", ["阪和線（羽衣支線）"]],
      ["tonoki", "富木", "とのき", []],
      ["kita-shinoda", "北信太", "きたしのだ", []],
      ["shinodayama", "信太山", "しのだやま", []],
      ["izumi-fuchu", "和泉府中", "いずみふちゅう", []],
      ["kumeda", "久米田", "くめだ", []],
      ["shimomatsu", "下松", "しもまつ", []],
      ["higashi-kishiwada", "東岸和田", "ひがしきしわだ", []],
      ["higashi-kaizuka", "東貝塚", "ひがしかいづか", []],
      ["izumi-hashimoto", "和泉橋本", "いずみはしもと", []],
      ["higashi-sano", "東佐野", "ひがしさの", []],
      ["kumatori", "熊取", "くまとり", []],
      ["hineno", "日根野", "ひねの", ["関西空港線"]],
      ["nagataki", "長滝", "ながたき", []],
      ["shinge", "新家", "しんげ", []],
      ["izumi-sunagawa", "和泉砂川", "いずみすながわ", []],
      ["izumi-tottori", "和泉鳥取", "いずみとっとり", []],
      ["yamanakadani", "山中渓", "やまなかだに", []],
      ["kii", "紀伊", "きい", []],
      ["musota", "六十谷", "むそた", []],
      ["kii-nakanoshima", "紀伊中ノ島", "きいなかのしま", []],
      ["wakayama", "和歌山", "わかやま", ["きのくに線", "和歌山線", "紀勢本線（和歌山市方面）", "和歌山電鐵貴志川線"]]
    ]
  },
  {
    id: "hanwa-branch", parentId: "hanwa", code: "R", name: "阪和線（羽衣支線）", color: "#a64e16",
    extent: "鳳〜東羽衣",
    stations: [
      ["otori", "鳳", "おおとり", ["阪和線（天王寺・和歌山方面）"]],
      ["higashi-hagoromo", "東羽衣", "ひがしはごろも", ["南海本線（羽衣）"]]
    ]
  },
  {
    id: "airport", code: "S", name: "関西空港線", color: "#205d9c",
    extent: "日根野〜関西空港",
    stations: [
      ["hineno", "日根野", "ひねの", ["阪和線"]],
      ["rinku-town", "りんくうタウン", "りんくうたうん", ["南海空港線"]],
      ["kansai-airport", "関西空港", "かんさいくうこう", ["南海空港線"]]
    ]
  }
];
