/*
 * 故宮不完美修復師 — 典藏修復工坊
 * Excel reference ranges embedded below: 2_節點對話矩陣_ABC and
 * 3_文物關卡與知識庫. All app state is local to this browser.
 */
"use strict";

const GAME_DATA = {
  nodes: {
    A: {
      A1: "你習慣先看清全局再排定先後；這次你依自己的步調安排文物碎片的位置。",
      A2: "你對細節有著敏銳的觀察力；這次你在細微的紋理之間細心對照，也讓留白成為畫面的一部分。",
      A3: "你希望把事情照顧得妥當周全；這次你選擇擺放想留下的碎片，讓邊線與留白一同成為畫面的一部分。",
      A4: "你懂得依照當下的狀態調整節奏；這次你順著當下的手感自由拼合，組出了屬於此刻的樣貌。",
      A0: "你按著自己的節奏完成了這次修復，讓文物的色澤與金色邊線交織出獨特的模樣。"
    },
    B: {
      B0: "你先停在拼合開始前，留下文物此刻的樣子；這也是一次可以自在停留的呈獻。",
      B1: "你在碎片全數上台後便從容停手，留下這份剛剛好的作品。",
      B2: "碎片全數上台後，你又細心調整了幾處細節才安心收尾。",
      B3: "你多次移動碎片，試著讓各處彼此呼應；每一次停手，都替作品留下自己的安排。",
      B4: "你把每片碎片都擺上工作台，並為作品保留自然縫隙。金色邊線與留白，一起成為作品的一部分。"
    },
    C: {
      C1: "這趟修復旅程剛開啟了溫柔的序章。哪怕只是一兩件器物的停留，你已經為自己留出了一段不被催促的時光；想繼續探索時，展廳隨時為你敞開。",
      C2: "你已經依照自己的步調走過了這幾件藏品的修復時光。不必急著把所有展櫃一次填滿，此刻停在這裡，就已經是一段完整而足夠的旅程。",
      C3: "你已將展廳裡的每一件藏品都溫柔地接住並留下金繼印記。回看這一路的選擇，無論是果斷停手還是細心打磨，每一道金線都是你與自己對話的證明。"
    },
    T: {
      T1: "需要的話，可以先看操作說明；開始後也能再打開。",
      T2: "你先把這片碎片放進畫面；金色線條沿著邊緣展開，其他痕跡也可以保留。",
      T3: "現在的樣子已經可以呈現了。你可以先留下來，也可以繼續調整。",
      T4: "畫面又有了新的變化。想先看看目前的整體樣子嗎？",
      T5: "這次的作品和關鍵選擇已記下。你可以回看作品，也可以前往下一件。"
    }
  },
  pretest: [
    {
      text: "週末原本安排了五件想做的事，下午過了一半時完成三件。接下來，你比較可能怎麼做？",
      options: [
        ["我會重新安排剩下兩件的先後，先完成目前最重要的一件。", "overall"],
        ["我會回頭看看已完成的三件，留意其中有沒有想再調整的細節。", "detail"],
        ["我會盡量把剩下兩件也做完，避免今天的計畫留下缺口。", "complete"],
        ["我會依照當下的精神重新安排剩下時間，也可能先休息。", "adapt"]
      ]
    },
    {
      text: "你花了不少心思準備一份報告，分享時大家大約十秒就看完。你第一個比較可能注意到什麼？",
      options: [
        ["我會注意報告中哪些頁面或細節被略過。", "detail"],
        ["我會想下次是否改用不同的呈現方式，讓重點更容易被看見。", "adapt"],
        ["我會先想報告是否清楚傳達原本要說的重點。", "overall"],
        ["我會想是不是有內容需要再確認，避免遺漏或出錯。", "complete"]
      ]
    },
    {
      text: "新買的白鞋出門後，鞋面沾到一小點泥巴。你接下來比較可能怎麼做？",
      options: [
        ["我會先檢查泥點是否擴散或鞋面是否受損，再決定怎麼處理。", "complete"],
        ["我會先安排好接下來的行程，找方便的時候再清理。", "overall"],
        ["我會先繼續行程，之後再看看這個小痕跡如何搭配或處理。", "adapt"],
        ["我會一直注意那個泥點，想找出清得最乾淨的方法。", "detail"]
      ]
    }
  ],
  artifacts: [
    {
      id: "jade_01", period: "清代 · 翡翠", name: "清 翠玉白菜", image: "玉器-翠玉白菜.jpg", slices: 4,
      poem: "白綠相間的玉葉層層舒展，葉脈間彷彿還凝著清晨的露水。天然的石紋與色澤，讓這株白菜顯得格外生動。願這份清亮與生機，陪你按自己的步調靜靜停留。",
      fact: "原為光緒帝瑾妃的嫁妝，工匠巧妙利用翡翠白綠漸層與裂紋，雕出鮮嫩欲滴的白菜。菜葉上停駐螽斯與蝗蟲，象徵新娘清白純潔，並寓意多子多孫、開枝散葉的吉祥祝福。",
    },
    {
      id: "jade_02", period: "清代 · 瑪瑙", name: "清 肉形石", image: "玉器-肉形石.jpg", slices: 5,
      poem: "溫潤的瑪瑙層次分明，在光影下透出令人會心一笑的暖意。大自然原本的紋理，經過巧思轉化成了獨一無二的風景。願這份從容與趣味，陪你輕鬆看待眼前的每一道痕跡。",
      fact: "這塊天然瑪瑙並非真的肉，卻有著肥瘦相間的層次！清代工匠發揮巧思，在頂部鑽出細小毛孔並染上醬色，將堅硬石材變身成剛起鍋、色香味俱全的東坡肉，令人垂涎欲滴。",
    },
    {
      id: "jade_03", period: "紅山文化晚期", name: "紅山文化晚期 玉豬龍", image: "玉器-玉豬龍.jpg", slices: 6,
      poem: "圓潤厚實的環狀玉身，帶著古樸又憨厚的神情。歷經數千年歲月，溫和的玉光依然靜靜流轉。願這份純粹而安定的力量，陪你帶著自己的節奏往前。",
      fact: "距今五千多年的史前超萌玉雕！圓滾滾的環狀造型長出招風耳、皺鼻頭與拱起的嘴巴，宛如動物胚胎般充滿生命元氣，既有豬的可愛又帶龍的神秘，是新石器時代紅山文化的代表。",
    },
    {
      id: "jade_04", period: "明代 · 玉器", name: "明 玉鰲魚花插", image: "玉器-玉鰲魚花插.jpg", slices: 6,
      poem: "灰白與褐彩在玉石上自然交融，雕出昂首躍動的生動姿態。金色線條為古雅的玉色添上一抹暖光。願這份向上舒展的朝氣，陪你自在前行。",
      fact: "「魚躍龍門」變成龍頭魚身的鰲魚啦！工匠巧妙運用玉石天然的灰褐與乳白色澤，雕出浪花中昂首向上的鰲魚與小龍，張開的大口正好用來插花，寓意「獨占鰲頭」、科舉高中！",
    },
    {
      id: "jade_05", period: "西漢晚期至東漢", name: "西漢晚期至東漢 玉辟邪", image: "玉器-玉辟邪.jpg", slices: 7,
      poem: "昂首闊步的瑞獸線條流暢，背上的雙翼帶著沉穩的氣度。金色紋路在玉色間微微閃亮，襯托出跨越千年的從容。願這份安定的守護，陪你把注意力放回當下。",
      fact: "結合獅子的威猛、神龍的祥瑞，背上還長出一對翅膀，是古代神話中能驅除邪祟的瑞獸！工匠以圓潤線條雕出昂首闊步的姿態，胸前刻有乾隆皇帝御製詩，歷經千年依舊霸氣十足。",
    },
    {
      id: "jade_06", period: "良渚文化晚期", name: "良渚文化晚期 玉琮", image: "玉器-玉琮.jpg", slices: 8,
      poem: "外方內圓的柱身沉靜佇立，細密的神祖面紋在光線下清晰展開。鎏金線條沿著輪廓延伸，為器物增添一分柔和暖意。願這份端正而平靜的秩序，陪你安心走好每一步。",
      fact: "外方內圓的柱狀玉器，象徵古人「天圓地方」的宇宙觀。這件近半公尺高的玉琮上雕琢了十七節、共六十八個神祖小眼面紋，上端還刻有神秘神鳥符號，是溝通天地的神聖禮器。",
    }
  ]
};

GAME_DATA.artifacts.forEach(item => { item.gallery = "jade"; });
const EXPANDED_ARTIFACTS = [
  { id: "porcelain_01", gallery: "porcelain", period: "北宋", name: "北宋 汝窯青瓷無紋水仙盆", image: "瓷器- 汝窯青瓷無紋水仙盆.png", slices: 5, shortIntro: "傳世汝窯中極罕見的通體無紋珍品，釉色如雨過天青般純淨溫潤，連乾隆皇帝都在盆底親題御製詩讚嘆。", poem: "天青釉色如雨後初晴的天空，不帶一絲裂紋卻依舊溫潤有光。平靜的弧線讓人自然放慢呼吸，願這份清雅陪你安心停留。", fact: "傳世汝窯多有開片裂紋，唯獨這件水仙盆通體天青無紋，宛如雨過天青般純淨溫潤。宋徽宗將其作為御用珍品，乾隆皇帝更愛不釋手，在盆底親題御製詩讚嘆其絕世之美。", kind: "basin", color: "#8eb7b3" },
  { id: "porcelain_02", gallery: "porcelain", period: "清 乾隆", name: "清 乾隆 霽青描金游魚轉心瓶", image: "瓷器-霽青描金游魚轉心瓶.png", slices: 6, shortIntro: "清代陶瓷界的巧妙機關之作，分為內外兩層，輕轉瓶頸便能透過鏤空開光看見金魚在水草間悠遊。", poem: "深藍釉色描繪細緻金紋，轉動之間彷彿看見游魚自在悠遊。外層的鏤空留白反而讓內裡風景更生動，願你也在忙亂中為自己留一扇窗。", fact: "堪稱清代陶瓷界的「黑科技」！這件轉心瓶分為內外兩層，只要輕輕轉動瓶頸，透過外瓶鏤空開光，就能看見內瓶繪製的金魚在水草間悠遊，宛如一座會動的立體水族箱。", kind: "vase", color: "#314b73" },
  { id: "porcelain_03", gallery: "porcelain", period: "北宋", name: "北宋 定窯白瓷嬰兒枕", image: "瓷器-定窯白瓷嬰兒枕.png", slices: 5, shortIntro: "牙白釉色溫潤如玉，嬰兒俯臥榻上神態俏皮可愛，枕內更藏有一塊小泥塊，輕搖便會發出清脆叮噹聲響。", poem: "側臉俯臥的稚氣神態溫柔可親，牙白釉光映著安穩午後。搖動時傳來的微弱聲響像提醒人不必事事緊繃，願這份童趣陪你卸下疲憊。", fact: "嬰兒側臉俯臥榻上、背部為枕面，神態俏皮可愛，牙白釉色溫潤。有趣的是，枕內藏有一塊泥塊，輕輕搖動便會叮叮作響，全世界同類作品僅存三件，堪稱國之瑰寶。", kind: "pillow", color: "#ddd8c8" },
  { id: "porcelain_04", gallery: "porcelain", period: "明 永樂", name: "明 永樂 青花穿蓮龍紋天球瓶", image: "瓷器-青花穿蓮龍紋天球瓶.png", slices: 6, shortIntro: "圓滾飽滿如天上星體，以進口蘇麻離青料繪製巨龍穿梭纏枝蓮花間，青花發色濃豔帶鐵鏽斑，氣勢磅礴。", poem: "飽滿圓潤的瓶身承載流暢線條，濃豔青花在蓮葉間勾勒出從容氣度。不刻意修飾的天然暈散反倒成就動人筆意，願你自在落子、隨心而行。", fact: "圓滾飽滿的瓶身宛如天上星體，因而得名「天球瓶」。工匠以進口蘇麻離青料在瓶腹繪製威猛巨龍穿梭於纏枝蓮花間，青花發色濃豔帶鐵鏽斑，氣勢磅礴，是永樂官窯的經典代表。", kind: "vase", color: "#5276a0" },
  { id: "porcelain_05", gallery: "porcelain", period: "清 康熙", name: "清 康熙 琺瑯彩黃地牡丹淺碗", image: "瓷器-琺瑯彩黃地牡丹淺碗.png", slices: 5, shortIntro: "景德鎮白瓷素胎送入紫禁城造辦處，以西洋琺瑯彩料在明黃地上彩繪盛開牡丹，富麗堂皇且存世極為稀少。", poem: "明黃釉地上牡丹層層綻放，中西合璧的色彩在碗沿溫柔舒展。每一筆細膩彩繪都記錄著慢工時光，提醒你當下的樣子就已足夠動人。", fact: "康熙皇帝最愛的宮廷奢華瓷器！工匠先在景德鎮燒好白瓷素胎，再送入北京紫禁城造辦處，以西洋傳入的琺瑯彩料於明黃地上彩繪盛開牡丹，富麗堂皇且存世極為稀少。", kind: "bowl", color: "#d9a936" },
  { id: "porcelain_06", gallery: "porcelain", period: "宋 建窯", name: "宋 建窯黑釉兔毫盞", image: "瓷器-建窯黑釉兔毫盞.png", slices: 5, shortIntro: "宋代文人鬥茶必備名器，烏黑濃釉在高溫窯變中自然流淌出如野兔毫毛般的細長金黃條紋，更能襯托白色茶沫。", poem: "深邃黑釉裡流淌著細密金絲，是火焰在窯中自然留下的獨特印記。厚實器型穩穩托住一盞茶香，願這份沉靜陪你接納自然的痕跡。", fact: "宋代文人「鬥茶」必備神器！濃稠烏黑的釉面在高溫燒製時自然流淌，形成如野兔毫毛般的細長金黃條紋。厚實胎骨能長效保溫，黑釉更能襯托出白色茶沫，讓茶湯色澤一覽無遺。", kind: "bowl", color: "#302c2b" },
  { id: "bronze_01", gallery: "bronze", period: "西周晚期", name: "西周晚期 毛公鼎", image: "銅器-毛公鼎.png", slices: 6, shortIntro: "鼎腹內鑄有五百字銘文，為現存銘文最長的青銅重器，歷經晚清戰亂轉手與私人捐獻，成為故宮鎮館之寶。", poem: "沉穩厚重的三足鼎立於眼前，歲月在青銅表面沉澱出溫潤光澤。五百字銘文靜靜守著千年前的囑託，願這份安穩陪你定下心神、從容前行。", fact: "鼎腹內鑄有五百字銘文，是目前現存銘文最長的青銅器，內容記錄周宣王對毛公的殷切訓勉與賞賜。晚清出土後歷經戰亂與多方轉手，最終由私人捐獻，成為故宮鎮館之寶。", kind: "ding", color: "#65765d" },
  { id: "bronze_02", gallery: "bronze", period: "商晚期", name: "商晚期 亞醜方尊", image: "銅器-亞醜方尊.png", slices: 6, shortIntro: "器內鑄有神秘「亞醜」族徽，全器布滿華麗獸面與龍紋，肩部更立雕八隻生動獸首，展現商代晚期高超鑄銅工藝。", poem: "方正挺拔的輪廓刻滿繁複雲雷紋飾，肩頭立雕的獸首在光影間格外生動。歷經三千年時光洗禮，古銅色澤更顯深邃迷人，願你自在停留。", fact: "器內鑄有神秘「亞醜」族徽，因而得名。方尊在青銅器中極為罕見，象徵製作者的崇高地位；全器布滿華麗獸面與龍紋，肩部更立雕八隻生動獸首，展現商代晚期高超的鑄銅技術。", kind: "fangzun", color: "#78805a" },
  { id: "bronze_03", gallery: "bronze", period: "戰國中期", name: "戰國中期 嵌綠松石金屬絲犧尊", image: "銅器-嵌綠松石金屬絲犧尊.png", slices: 5, shortIntro: "造型宛如一頭昂首佇立的小牛，牛身鑲嵌閃耀綠松石與細緻金屬絲構成華麗幾何雲紋，背部還設有可掀開的活蓋盛酒。", poem: "昂首佇立的小牛神態生動可親，綠松石與金屬絲交織出細膩光芒。古人將巧思藏進日常盛酒器裡，既有禮制莊重又不失靈動。", fact: "造型宛如一頭昂首佇立的小牛，其實是戰國時期的盛酒器！牛身鑲嵌閃耀的綠松石與細緻金屬絲，構成華麗幾何雲紋，背部還設有可掀開的活蓋以便倒酒，兼具實用與時尚感。", kind: "ox", color: "#78805a" },
  { id: "bronze_04", gallery: "bronze", period: "西周晚期", name: "西周晚期 頌壺", image: "銅器-頌壺.png", slices: 6, shortIntro: "西周晚期豪華大酒壺，蓋內與頸部各鑄有一百五十二字相同銘文，記錄周王賞賜並勉勵鑄造者「頌」恪盡職守的榮耀時刻。", poem: "修長優雅的壺身承載古老記憶，斑駁銅綠與金繼微光在輪廓間彼此輝映。不追求完美無瑕的本來面貌，反而讓每道痕跡都有了故事。", fact: "因鑄造者名為「頌」而得名，是西周晚期的豪華大酒壺。蓋內與頸部各鑄有一百五十二字相同銘文，記錄周王賞賜頌並勉勵其恪盡職守的榮耀時刻，連帶成為西周禮制的重要見證。", kind: "hu", color: "#68745b" }
];
GAME_DATA.artifacts.push(...EXPANDED_ARTIFACTS);
const ARTIFACT_INTROS = {
  jade_01: "白綠相間的玉葉層層舒展，葉脈間彷彿還凝著清晨的露水。", jade_02: "溫潤的瑪瑙層次分明，在光影下透出令人會心一笑的暖意。",
  jade_03: "圓潤厚實的環狀玉身，帶著古樸又憨厚的神情。", jade_04: "灰白與褐彩在玉石上自然交融，雕出昂首躍動的生動姿態。",
  jade_05: "昂首闊步的瑞獸線條流暢，背上的雙翼帶著沉穩的氣度。", jade_06: "外方內圓的柱身沉靜佇立，細密的神祖面紋在光線下清晰展開。"
};

const STORAGE_KEY = "palaceRestorerJadeV1";
const assetPromises = new Map();
const DIRECTIONS = { overall: "A1", detail: "A2", complete: "A3", adapt: "A4" };
const ROLE_DATA = {
  A0: { adjective: "自在", name: "修復匠", description: "不趕工，也不設唯一的次序；照自己的步調安排手邊的修復工作。" },
  A1: { adjective: "沉著", name: "修繕掌事", description: "先看整體，再依心中的次序安排手邊的修復工作。" },
  A2: { adjective: "細察", name: "細作匠", description: "留意器物的色澤與紋理，在細節之間尋找自在的擺放方式。" },
  A3: { adjective: "周全", name: "護器匠", description: "多照看幾處，也替留白留下一席位置。" },
  A4: { adjective: "靈巧", name: "鑲嵌匠", description: "跟著當下的手感調整，沒有固定陣列，也能成就一件作品。" }
};
const PETS = {
  tiger: { name: "小白虎", image: "./assets/pet_tiger.png", description: "「守著宮門與珍藏的小小白虎。」" },
  dragon: { name: "小青龍", image: "./assets/pet_dragon.png", description: "伴著雲氣巡遊宮苑的小青龍。" }
};
const ACCESSORY_SLOTS = [
  { id: "head", name: "頭飾帽冠", grid: 1 },
  { id: "hand", name: "懷抱手持", grid: 3 },
  { id: "base", name: "底座與特效", grid: 4 }
];
const ACCESSORY_ITEMS = [
  { id: "head-01", slot: "head", grid: 1, cell: 0, name: "九龍鎏金小皇冠", rarity: "SSR" },
  { id: "head-02", slot: "head", grid: 1, cell: 1, name: "額間金繼花鈿額飾", rarity: "SR" },
  { id: "head-03", slot: "head", grid: 1, cell: 2, name: "金角纏枝紅繩鈴", rarity: "S" },
  { id: "head-04", slot: "head", grid: 1, cell: 3, name: "修復師雙鏡片小圓帽", rarity: "A" },
  { id: "head-05", slot: "head", grid: 1, cell: 4, name: "宋代文人小方巾", rarity: "A" },
  { id: "head-06", slot: "head", grid: 1, cell: 5, name: "《翠玉白菜》迷你髮夾", rarity: "S", milestone: "jade3" },
  { id: "head-07", slot: "head", grid: 1, cell: 6, name: "金繼微光蓮花簪", rarity: "A", milestone: "adjust5" },
  { id: "head-08", slot: "head", grid: 1, cell: 7, name: "紫禁雪夜絨毛聖誕帽", season: "christmas" },
  { id: "head-09", slot: "head", grid: 1, cell: 8, name: "新春金元寶小財神帽", season: "newyear" },
  { id: "hand-01", slot: "hand", grid: 3, cell: 0, name: "《肉形石》東坡肉食盒", rarity: "SSR" },
  { id: "hand-02", slot: "hand", grid: 3, cell: 1, name: "羊脂白玉小如意", rarity: "SR" },
  { id: "hand-03", slot: "hand", grid: 3, cell: 2, name: "迷你《谿山行旅圖》卷軸", rarity: "S" },
  { id: "hand-04", slot: "hand", grid: 3, cell: 3, name: "青花瓷小茶盞", rarity: "A" },
  { id: "hand-05", slot: "hand", grid: 3, cell: 4, name: "金繼修復小刷子", rarity: "S" },
  { id: "hand-06", slot: "hand", grid: 3, cell: 5, name: "竹編點心小食盒", rarity: "A" },
  { id: "hand-07", slot: "hand", grid: 3, cell: 6, name: "汝窯天青蓮花小茶盞", rarity: "A" },
  { id: "hand-08", slot: "hand", grid: 3, cell: 7, name: "青花紅果聖誕小花圈", season: "christmas" },
  { id: "hand-09", slot: "hand", grid: 3, cell: 8, name: "金元寶與「大吉」紅包袋", season: "newyear" },
  { id: "base-01", slot: "base", grid: 4, cell: 0, name: "太湖石雲霧小假山", rarity: "SSR" },
  { id: "base-02", slot: "base", grid: 4, cell: 1, name: "發光金繼星塵光環", rarity: "SR" },
  { id: "base-03", slot: "base", grid: 4, cell: 2, name: "青花纏枝蓮紋圓瓷盤", rarity: "S" },
  { id: "base-04", slot: "base", grid: 4, cell: 3, name: "紫禁飛天金色飄帶", rarity: "A" },
  { id: "base-05", slot: "base", grid: 4, cell: 4, name: "瑞獸青銅小香爐", rarity: "S", milestone: "tour" },
  { id: "base-06", slot: "base", grid: 4, cell: 5, name: "明黃流蘇錦緞蒲團", rarity: "A" },
  { id: "base-07", slot: "base", grid: 4, cell: 6, name: "金繼留白小畫框背景", rarity: "A", milestone: "b4" },
  { id: "base-08", slot: "base", grid: 4, cell: 7, name: "紫禁初雪飄雪光陣", season: "christmas" },
  { id: "base-09", slot: "base", grid: 4, cell: 8, name: "宮燈煙火迎春底座", season: "newyear" }
];
const ACCESSORY_SEASONS = [
  { id: "permanent", name: "常駐" },
  { id: "christmas", name: "聖誕特展" },
  { id: "newyear", name: "新春特展" }
];
const GACHA_RATES = [
  { id: "SSR", name: "御珍", rate: 5 },
  { id: "SR", name: "巧工", rate: 20 },
  { id: "S", name: "雅玩", rate: 35 },
  { id: "A", name: "尚用", rate: 40 }
];
const ACCESSORY_GET_TEXT = {
  jade3: "里程碑贈禮：玉器館首次入藏 3 件文物。",
  adjust5: "里程碑贈禮：累計微調配件 5 次。",
  b4: "里程碑贈禮：首次留下自然縫隙完成呈獻。",
  tour: "里程碑贈禮：玉器、瓷器、銅器各完成 1 件修復。"
};
const byId = id => document.getElementById(id);
const screens = [...document.querySelectorAll(".screen")];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const SOUND_PREF_KEY = "palaceRestorationSoundMuted";
const AUDIO_FILES = {
  bgm: "./assets/audio/bgm_studio.mp3",
  door: "./assets/audio/sfx_door.mp3",
  paper: "./assets/audio/sfx_ui_paper.mp3",
  place: "./assets/audio/sfx_place.mp3",
  stamp: "./assets/audio/sfx_stamp.mp3"
};
const sound = { muted: false, started: false, bgm: null, effects: {}, targetVolume: .27, fadeToken: 0 };

const app = {
  screen: "home", direction: "A0", current: null, assetCache: new Map(),
  game: null, reference: false, pointer: null, canvasSize: { width: 0, height: 0 },
  store: loadStore(), tutorialSeen: false, pendingResult: null, companionTimer: 0,
  activeGallery: "jade", wardrobeSeason: "permanent", gachaSeason: "permanent",
  gachaPet: null, gachaSlot: "head",
  selectedAccessory: "head-01", previewAccessory: null, previewLayouts: {},
  petPromise: null, cosmeticPromise: null, petArt: {}, accessoryArt: new Map(), gachaBoxArt: "", gachaBusy: false, resultView: null
};

function loadStore() {
  try { localStorage.removeItem(STORAGE_KEY); } catch (_) { /* This session still starts empty if storage is unavailable. */ }
  return {
    version: 2, completed: [], history: [], coins: 0, activePet: null, unlockedPets: [],
    ownedItems: [], equipped: { tiger: {}, dragon: {} },
    outfitLayouts: { tiger: {}, dragon: {} }, adjustmentCount: 0, milestones: []
  };
}
function saveStore() {
  try { localStorage.removeItem(STORAGE_KEY); } catch (_) { /* Collection progress is kept in memory for this page only. */ }
}
function showScreen(name) {
  app.screen = name;
  setBackgroundMusicVolume(name === "workbench" ? .14 : .27);
  document.querySelector(".topbar")?.classList.toggle("lobby-active", name === "hall");
  for (const screen of screens) {
    const active = screen.id === `${name}Screen`;
    screen.hidden = !active;
    screen.classList.toggle("active", active);
  }
  window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "auto" : "smooth" });
}
function showMessage(content, title = "宮中小箋") {
  const body = byId("messageBody");
  body.replaceChildren();
  for (const line of String(content).split("\n")) {
    const p = document.createElement("p"); p.textContent = line; body.append(p);
  }
  byId("messageTitle").textContent = title;
  openModal(byId("messageModal"));
}

function initAudio() {
  try { sound.muted = localStorage.getItem(SOUND_PREF_KEY) === "1"; } catch (_) { sound.muted = false; }
  sound.bgm = new Audio(encodeURI(AUDIO_FILES.bgm));
  sound.bgm.loop = true; sound.bgm.preload = "auto"; sound.bgm.volume = 0; sound.bgm.muted = sound.muted;
  for (const name of ["door", "paper", "place", "stamp"]) {
    const effect = new Audio(encodeURI(AUDIO_FILES[name]));
    effect.preload = "auto"; effect.volume = name === "place" ? .55 : .7; effect.muted = sound.muted;
    sound.effects[name] = effect;
  }
  updateSoundButton();
}
function updateSoundButton() {
  const button = byId("soundToggle"); if (!button) return;
  button.classList.toggle("muted", sound.muted);
  button.setAttribute("aria-pressed", String(!sound.muted));
  const label = sound.muted ? "開啟音效" : "關閉音效";
  button.setAttribute("aria-label", label); button.title = label;
}
function toggleSound() {
  sound.muted = !sound.muted;
  try { localStorage.setItem(SOUND_PREF_KEY, sound.muted ? "1" : "0"); } catch (_) { /* Keep the current page preference if storage is unavailable. */ }
  if (sound.bgm) sound.bgm.muted = sound.muted;
  Object.values(sound.effects).forEach(effect => { effect.muted = sound.muted; });
  updateSoundButton();
  if (!sound.muted && sound.started) {
    setBackgroundMusicVolume(sound.targetVolume);
    if (sound.bgm?.paused) void sound.bgm.play().catch(() => {});
  }
}
function startAudioSession() {
  if (sound.started) return;
  sound.started = true;
  if (!sound.muted && sound.bgm) {
    sound.bgm.volume = 0; void sound.bgm.play().catch(() => {});
    setBackgroundMusicVolume(sound.targetVolume);
  }
}
function setBackgroundMusicVolume(target) {
  sound.targetVolume = target;
  const bgm = sound.bgm; if (!bgm) return;
  const token = ++sound.fadeToken, from = bgm.volume, start = performance.now(), duration = 700;
  if (reducedMotion.matches) { bgm.volume = target; return; }
  const step = now => {
    if (token !== sound.fadeToken) return;
    const progress = Math.min(1, (now - start) / duration);
    bgm.volume = from + (target - from) * progress;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
function playSfx(name) {
  const effect = sound.effects[name]; if (!effect || sound.muted) return;
  try { effect.currentTime = 0; void effect.play().catch(() => {}); } catch (_) { /* Ignore playback interruptions from rapid input. */ }
}
function openModal(dialog) {
  if (!dialog || dialog.open) return;
  dialog.showModal();
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image(); image.onload = () => resolve(image); image.onerror = () => reject(new Error(`圖片載入失敗：${src}`)); image.src = src;
  });
}
function trimTransparentCanvas(source, padding = 6) {
  const ctx = source.getContext("2d", { willReadFrequently: true }), { width, height } = source;
  const pixels = ctx.getImageData(0, 0, width, height).data;
  let minX = width, minY = height, maxX = -1, maxY = -1;
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) if (pixels[(y * width + x) * 4 + 3] > 8) {
    minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y);
  }
  if (maxX < minX) return source;
  minX = Math.max(0, minX - padding); minY = Math.max(0, minY - padding);
  maxX = Math.min(width - 1, maxX + padding); maxY = Math.min(height - 1, maxY + padding);
  const out = document.createElement("canvas"); out.width = maxX - minX + 1; out.height = maxY - minY + 1;
  out.getContext("2d").drawImage(source, minX, minY, out.width, out.height, 0, 0, out.width, out.height);
  return out;
}
function processAccessoryCell(image, cell) {
  const x0 = Math.round(image.naturalWidth * (cell % 3) / 3), x1 = Math.round(image.naturalWidth * ((cell % 3) + 1) / 3);
  const y0 = Math.round(image.naturalHeight * Math.floor(cell / 3) / 3), y1 = Math.round(image.naturalHeight * (Math.floor(cell / 3) + 1) / 3);
  const canvas = document.createElement("canvas"); canvas.width = x1 - x0; canvas.height = y1 - y0;
  const ctx = canvas.getContext("2d", { willReadFrequently: true }); ctx.drawImage(image, x0, y0, canvas.width, canvas.height, 0, 0, canvas.width, canvas.height);
  const frame = ctx.getImageData(0, 0, canvas.width, canvas.height), d = frame.data;
  for (let i = 0; i < d.length; i += 4) {
    const r = d[i], g = d[i + 1], b = d[i + 2], hi = Math.max(r, g, b), lo = Math.min(r, g, b), neutral = hi - lo < 30;
    if (r > 235 && g > 235 && b > 235) d[i + 3] = 0;
    else if (neutral && hi > 205) d[i + 3] = Math.round(d[i + 3] * Math.max(0, Math.min(1, (235 - hi) / 30)));
  }
  ctx.putImageData(frame, 0, 0);
  return trimTransparentCanvas(canvas, 5).toDataURL("image/png");
}
async function loadPetAssets() {
  if (app.petPromise) return app.petPromise;
  app.petPromise = Promise.all(Object.entries(PETS).map(async ([id, pet]) => {
    const image = await loadImage(encodeURI(pet.image)), canvas = document.createElement("canvas");
    canvas.width = image.naturalWidth; canvas.height = image.naturalHeight; canvas.getContext("2d").drawImage(image, 0, 0);
    app.petArt[id] = trimTransparentCanvas(canvas, 8).toDataURL("image/png");
  })).catch(error => { app.petPromise = null; throw error; });
  return app.petPromise;
}
async function loadCosmeticAssets() {
  if (app.cosmeticPromise) return app.cosmeticPromise;
  app.cosmeticPromise = (async () => {
    await loadPetAssets();
    app.gachaBoxArt = encodeURI("./assets/gacha_box.png");
    const sheets = await Promise.all([1, 3, 4].map(grid => loadImage(encodeURI(`./assets/acc_grid_${grid}.png`))));
    const sheetIndex = { 1: 0, 3: 1, 4: 2 };
    for (const item of ACCESSORY_ITEMS) app.accessoryArt.set(item.id, processAccessoryCell(sheets[sheetIndex[item.grid]], item.cell));
  })();
  return app.cosmeticPromise;
}
function accessoryLayout(petId, item) {
  const saved = app.store.outfitLayouts[petId]?.[item.id]; if (saved) return saved;
  if (item.slot === "base") {
    const base = {
      "base-01": [50, 52, 106], "base-02": [50, 48, 110], "base-03": [50, 55, 102],
      "base-04": [50, 48, 112], "base-05": [50, 57, 100], "base-06": [50, 56, 102],
      "base-07": [50, 50, 108], "base-08": [50, 52, 112], "base-09": [50, 56, 115]
    }[item.id] || [50, 50, 100];
    return { x: base[0], y: base[1], width: base[2] };
  }
  const anchors = petId === "dragon"
    ? { head: [51, 29, 23], hand: [61, 58, 18] }
    : { head: [50, 29, 23], hand: [62, 59, 18] };
  const values = [...anchors[item.slot]];
  return { x: values[0], y: values[1], width: values[2] };
}
function createPetDoll(petId, options = {}) {
  const doll = document.createElement("div"); doll.className = `pet-doll ${options.className || ""}${options.interactive ? " pet-doll-interactive" : ""}`; doll.setAttribute("aria-hidden", "true");
  const equipped = app.store.equipped[petId] || {};
  const chosen = ACCESSORY_SLOTS.map(slot => {
    const id = equipped[slot.id];
    if (id) return ACCESSORY_ITEMS.find(item => item.id === id);
    return null;
  });
  const tryOn = options.preview && options.preview.petId === petId ? ACCESSORY_ITEMS.find(item => item.id === options.preview.itemId) : null;
  const itemsBySlot = new Map(chosen.filter(Boolean).map(item => [item.slot, item]));
  if (tryOn) itemsBySlot.set(tryOn.slot, tryOn);
  for (const id of Object.values(options.previews || {})) {
    const item = ACCESSORY_ITEMS.find(row => row.id === id);
    if (item) itemsBySlot.set(item.slot, item);
  }
  for (const slot of ["base", "pet", "head", "hand"]) {
    if (slot === "pet") {
      const pet = document.createElement("img"); pet.className = "pet-body"; pet.src = app.petArt[petId] || PETS[petId].image; pet.alt = ""; pet.draggable = false; doll.append(pet); continue;
    }
    const item = itemsBySlot.get(slot); if (!item) continue;
    const imageSrc = app.accessoryArt.get(item.id); if (!imageSrc) continue;
    const isPreview = options.preview?.itemId === item.id && options.preview.petId === petId || options.previews?.[slot] === item.id;
    const layout = (isPreview && app.previewLayouts[item.id]) || accessoryLayout(petId, item);
    const layer = document.createElement("img"); layer.className = `pet-layer pet-layer-${slot}`; layer.src = imageSrc; layer.alt = ""; layer.draggable = false;
    layer.dataset.item = item.id;
    if (options.interactive) layer.classList.add("draggable-layer", ...(app.selectedAccessory === item.id ? ["selected-layer"] : []));
    layer.style.left = `${layout.x}%`; layer.style.top = `${layout.y}%`; layer.style.width = `${layout.width}%`;
    if (slot === "base") layer.style.height = `${layout.width}%`;
    doll.append(layer);
  }
  return doll;
}
function renderPetAvatar(host, petId = app.store.activePet, preview = null) {
  if (!host || !petId || !PETS[petId]) return;
  host.replaceChildren(createPetDoll(petId, { className: "avatar-doll", preview }));
  const name = byId("companionName"); if (name && host.id === "companionAvatar") name.textContent = `${PETS[petId].name}・修補小幫手`;
}
function openInitialPetChoice() {
  const host = byId("petChoiceCards"), dialog = byId("petChoiceModal");
  host.replaceChildren();
  for (const [id, pet] of Object.entries(PETS)) {
    const card = document.createElement("article"); card.className = "pet-choice-card";
    const stage = document.createElement("div"); stage.className = "pet-preview-stage"; stage.dataset.petStage = id; stage.append(createPetDoll(id));
    const title = document.createElement("h3"); title.textContent = pet.name;
    const description = document.createElement("p"); description.textContent = pet.description;
    const button = document.createElement("button"); button.className = "primary-button"; button.type = "button"; button.textContent = "免費領養同行";
    button.addEventListener("click", () => {
      app.store.activePet = id; app.store.unlockedPets = [id];
      dialog.close(); showScreen("hall"); renderHall();
    });
    card.append(stage, title, description, button); host.append(card);
  }
  openModal(dialog);
  void loadPetAssets().then(() => {
    if (dialog.open) host.querySelectorAll("[data-pet-stage]").forEach(stage => stage.replaceChildren(createPetDoll(stage.dataset.petStage)));
  }).catch(error => console.warn("靈獸圖載入失敗，將使用原始圖檔顯示。", error));
}
function makeDialogButtonsWork() {
  document.querySelectorAll("[data-close]").forEach(button => button.addEventListener("click", () => byId(button.dataset.close).close()));
  document.querySelectorAll("dialog").forEach(dialog => {
    dialog.addEventListener("click", event => {
      if (event.target === dialog && dialog.id !== "petChoiceModal" && !(dialog.id === "gachaRevealModal" && app.gachaBusy)) dialog.close();
    });
  });
  byId("petChoiceModal").addEventListener("cancel", event => event.preventDefault());
}

function buildPretest() {
  const form = byId("pretestForm");
  form.replaceChildren();
  GAME_DATA.pretest.forEach((question, qi) => {
    const field = document.createElement("fieldset");
    field.className = "question-card";
    const legend = document.createElement("legend");
    legend.className = "sr-only";
    legend.textContent = `第 ${qi + 1} 題`;
    const title = document.createElement("div"); title.className = "question-heading";
    const number = document.createElement("span"); number.className = "question-number"; number.textContent = `第 ${qi + 1} 題`;
    const heading = document.createElement("h2"); heading.textContent = question.text;
    title.append(number, heading);
    const options = document.createElement("div"); options.className = "choice-list";
    question.options.forEach(([text, direction], oi) => {
      const label = document.createElement("label"); label.className = "choice-option";
      const radio = document.createElement("input"); radio.type = "radio"; radio.name = `q${qi}`; radio.value = direction;
      radio.addEventListener("change", updatePretestButton);
      const letter = document.createElement("span"); letter.className = "choice-letter"; letter.textContent = `${String.fromCharCode(65 + oi)}.`;
      const answer = document.createElement("span"); answer.textContent = text;
      label.append(radio, letter, answer); options.append(label);
    });
    field.append(legend, title, options); form.append(field);
  });
}
function updatePretestButton() {
  byId("enterHallButton").disabled = GAME_DATA.pretest.some((_, i) => !byId("pretestForm").querySelector(`input[name="q${i}"]:checked`));
}
function calculateDirection() {
  const picks = GAME_DATA.pretest.map((_, i) => byId("pretestForm").querySelector(`input[name="q${i}"]:checked`)?.value);
  const scores = { overall: 0, detail: 0, complete: 0, adapt: 0 };
  picks.forEach(pick => { scores[pick] += 1; });
  const high = Math.max(...Object.values(scores));
  const leaders = Object.keys(scores).filter(key => scores[key] === high);
  const finalKey = leaders.length === 1 ? leaders[0] : picks[2];
  return DIRECTIONS[finalKey];
}
function finishPretest(skipped) {
  app.direction = skipped ? "A0" : calculateDirection();
  if (skipped) { openInitialPetChoice(); return; }
  renderPersonaScreen(); showScreen("persona");
}
function roleImagePath(direction) {
  const key = Object.prototype.hasOwnProperty.call(ROLE_DATA, direction) ? direction : "A0";
  return encodeURI(`./assets/role_${key}.png`);
}
function makeRoleImage(direction) {
  const image = document.createElement("img");
  image.src = roleImagePath(direction); image.alt = ""; image.decoding = "async"; image.draggable = false;
  return image;
}
function renderPersonaScreen() {
  const role = ROLE_DATA[app.direction] || ROLE_DATA.A0;
  byId("personaPortrait").replaceChildren(makeRoleImage(app.direction));
  byId("personaAdjective").textContent = `${role.adjective}之心`;
  byId("personaRoleName").textContent = `${role.adjective}的${role.name}`;
  byId("personaDescription").textContent = role.description;
}
function beginJourney() {
  const overlay = byId("gateTransition"), button = byId("startButton");
  if (!overlay.hidden) return;
  button.disabled = true; overlay.hidden = false; overlay.classList.remove("opening");
  void overlay.offsetWidth; overlay.classList.add("opening");
  let finished = false;
  const enterPretest = () => {
    if (finished) return;
    finished = true; window.clearTimeout(fallback);
    overlay.hidden = true; overlay.classList.remove("opening"); button.disabled = false;
    showScreen("pretest");
  };
  const fallback = window.setTimeout(enterPretest, 1800);
  overlay.addEventListener("animationend", event => { if (event.target === overlay) enterPretest(); }, { once: true });
}

function renderHall() {
  const grid = byId("collectionGrid"); grid.replaceChildren();
  const galleries = { jade: "玉器館", porcelain: "瓷器館", bronze: "銅器館", textile: "織品館", painting: "書畫館" };
  document.querySelectorAll(".gallery-tab").forEach(tab => {
    const active = tab.dataset.gallery === app.activeGallery; tab.classList.toggle("active", active); tab.setAttribute("aria-selected", String(active));
  });
  const galleryArtifacts = GAME_DATA.artifacts.filter(item => item.gallery === app.activeGallery);
  if (!galleryArtifacts.length) {
    const notice = document.createElement("article"); notice.className = "gallery-coming double-frame";
    const seal = document.createElement("div"); seal.className = "gallery-coming-seal"; seal.textContent = "籌";
    const eyebrow = document.createElement("p"); eyebrow.className = "eyebrow"; eyebrow.textContent = "EXHIBITION IN PREPARATION";
    const title = document.createElement("h2"); title.textContent = `${galleries[app.activeGallery]}・特展籌備中`;
    const text = document.createElement("p"); text.textContent = "造辦處正細心整理典藏，待文物與展陳就緒，便會在此與你相見。";
    notice.append(seal, eyebrow, title, text); grid.append(notice);
  }
  for (const artifact of galleryArtifacts) {
    const complete = app.store.completed.includes(artifact.id);
    const article = document.createElement("article"); article.className = `collection-card${complete ? " completed" : ""}`;
    const art = document.createElement("div"); art.className = "collection-art";
    const preview = document.createElement("canvas"); preview.setAttribute("aria-hidden", "true"); preview.dataset.artifact = artifact.id; art.append(preview);
    const copy = document.createElement("div"); copy.className = "collection-copy";
    const eyebrow = document.createElement("p"); eyebrow.className = "eyebrow"; eyebrow.textContent = artifact.period;
    const title = document.createElement("h2"); title.textContent = artifact.name;
    const description = document.createElement("p"); description.textContent = artifact.shortIntro || ARTIFACT_INTROS[artifact.id] || "走近藏品的紋理與色澤，依自己的步調拼合呈獻。";
    if (complete) { const seal = document.createElement("span"); seal.className = "collect-label"; seal.textContent = "已入藏"; copy.append(seal); }
    const button = document.createElement("button"); button.type = "button"; button.textContent = complete ? "再次修復" : "進入修復室";
    button.addEventListener("click", () => enterWorkbench(artifact));
    copy.append(eyebrow, title, description, button); article.append(art, copy); grid.append(article);
    drawCollectionPreview(preview, artifact);
    if (!app.assetCache.has(artifact.id)) void loadArtifactImage(artifact).then(() => drawCollectionPreview(preview, artifact));
  }
  byId("journeyButton").hidden = app.store.completed.length === 0;
  const role = ROLE_DATA[app.direction] || ROLE_DATA.A0;
  byId("hallPersonaImage").src = roleImagePath(app.direction);
  byId("hallPersonaName").textContent = `${role.adjective}的${role.name}`;
  byId("hallWhisper").textContent = "「靈獸陪你收好修復腰牌，三座展館已為你敞開。」";
  const tourGalleries = ["jade", "porcelain", "bronze"];
  const tourDone = tourGalleries.filter(gallery => GAME_DATA.artifacts.some(item => item.gallery === gallery && app.store.completed.includes(item.id)));
  byId("threeTourProgress").textContent = `三館巡禮　${tourDone.length}/3 ${app.store.milestones.includes("tour") ? "・紀念底座已解鎖" : "・各完成 1 件修復即可解鎖紀念底座"}`;
  updateFoilBalance();
  byId("activeSpiritName").textContent = app.store.activePet ? PETS[app.store.activePet].name : "尚未選擇";
  if (app.store.activePet) {
    const host = byId("activeSpiritAvatar"); renderPetAvatar(host, app.store.activePet);
    void loadCosmeticAssets().then(() => renderPetAvatar(host, app.store.activePet));
  }
}

function updateFoilBalance() {
  [byId("hallFoilBalance"), byId("spiritBalance"), byId("gachaBalance")].forEach(node => {
    if (node) node.innerHTML = renderFoilAmount(app.store.coins || 0);
  });
}
function renderFoilCoinIcon() {
  return '<svg class="foil-coin-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="#E3BE69" stroke="#8A6621" stroke-width="1.3" fill-rule="evenodd" d="M12 1.8A10.2 10.2 0 1 0 12 22.2A10.2 10.2 0 1 0 12 1.8ZM8.9 8.9H15.1V15.1H8.9Z"/><circle cx="12" cy="12" r="8" fill="none" stroke="#FFF2C2" stroke-opacity=".65" stroke-width="1"/><rect x="8.9" y="8.9" width="6.2" height="6.2" rx=".5" fill="none" stroke="#8A6621" stroke-width="1.1"/></svg>';
}
function renderFoilAmount(amount, prefix = "", suffix = "") {
  return '<span class="foil-amount">' + renderFoilCoinIcon() + '<span>' + prefix + amount + ' 鎏金箔' + suffix + '</span></span>';
}

function openSpiritPavilion() {
  void loadCosmeticAssets().then(() => {
    const host = byId("spiritCards"); host.replaceChildren(); updateFoilBalance();
    for (const [id, pet] of Object.entries(PETS)) {
      const unlocked = app.store.unlockedPets.includes(id), card = document.createElement("article"); card.className = `spirit-card${unlocked ? " unlocked" : " locked"}`;
      const stage = document.createElement("div"); stage.className = "pet-preview-stage"; stage.append(createPetDoll(id));
      const title = document.createElement("h3"); title.textContent = pet.name;
      const description = document.createElement("p"); description.textContent = pet.description;
      const button = document.createElement("button"); button.type = "button";
      if (!unlocked) {
        button.className = "primary-button"; button.innerHTML = renderFoilAmount(30, "花費 ", " 喚醒"); button.disabled = app.store.coins < 30;
        button.addEventListener("click", () => {
          if (app.store.coins < 30) return;
          app.store.coins -= 30; app.store.unlockedPets.push(id); app.store.activePet = id;
          updateFoilBalance(); openSpiritPavilion(); renderHall();
        });
      } else {
        button.className = app.store.activePet === id ? "secondary-button" : "primary-button";
        button.textContent = app.store.activePet === id ? "正陪伴你" : "帶牠同行"; button.disabled = app.store.activePet === id;
        button.addEventListener("click", () => { app.store.activePet = id; byId("spiritModal").close(); renderHall(); });
      }
      card.append(stage, title, description, button); host.append(card);
    }
    openModal(byId("spiritModal"));
  });
}

function renderGacha() {
  const host = byId("gachaContent"), activePet = app.store.activePet || app.store.unlockedPets[0] || "tiger";
  const featured = ACCESSORY_ITEMS.filter(item => item.season === (app.gachaSeason === "permanent" ? undefined : app.gachaSeason)).slice(0, 5);
  if (featured.length < 4) featured.push(...ACCESSORY_ITEMS.filter(item => !item.season && !item.milestone && !featured.includes(item)).slice(0, 4 - featured.length));
  const slots = ACCESSORY_SLOTS.map(slot => ({
    ...slot,
    complete: !ACCESSORY_ITEMS.some(item => item.slot === slot.id && !item.season && !item.milestone && !app.store.ownedItems.includes(item.id))
  }));
  const selectedSlot = slots.find(slot => slot.id === app.gachaSlot) || slots[0];
  host.innerHTML = `<div class="season-tabs" role="tablist" aria-label="多寶格櫥窗">${ACCESSORY_SEASONS.map(season => `<button type="button" class="season-tab${app.gachaSeason === season.id ? " active" : ""}" data-gacha-season="${season.id}">${season.name}</button>`).join("")}</div>
    <p id="gachaBalance" class="gacha-balance foil-balance">鎏金箔 ${app.store.coins}</p>
    <section class="featured-window"><h3>本期精選賞寶</h3><div class="featured-items">${featured.map(item => `<div class="featured-item"><img src="${app.accessoryArt.get(item.id) || ""}" alt=""><span>${item.name}</span>${!item.season && app.gachaSeason !== "permanent" ? "<small>常駐珍藏</small>" : ""}</div>`).join("")}</div></section>
    ${app.gachaSeason === "permanent" ? `<p class="gacha-shared-note">所有飾品皆為雙靈獸共用</p><div class="gacha-targets"><b>御製欽點部位</b><div class="slot-targets">${slots.map(slot => `<button type="button" class="slot-target${app.gachaSlot === slot.id ? " active" : ""}" data-slot-target="${slot.id}" aria-label="${slot.name}${slot.complete ? "，已集齊" : ""}" title="${slot.name}" ${slot.complete ? "disabled" : ""}><span>${slot.id === "head" ? "冠" : slot.id === "hand" ? "持" : "座"}</span><small>${slot.complete ? "已集齊" : slot.name}</small></button>`).join("")}</div></div>
      <div class="gacha-options"><article><span class="gacha-mark">隨</span><div><h3>隨緣開匣</h3><p>常駐全池隨機一件</p></div><button class="primary-button" type="button" data-pull="random">${renderFoilAmount(10)}</button></article><article><span class="gacha-mark">製</span><div><h3>御製欽點</h3><p>指定${selectedSlot.name}・必出未擁有</p></div><button class="primary-button" type="button" data-pull="slot" ${selectedSlot.complete ? "disabled" : ""}>${renderFoilAmount(20)}</button></article></div>`
      : `<div class="season-chest"><div class="season-chest-seal">${app.gachaSeason === "christmas" ? "雪" : "春"}</div><div><h3>${app.gachaSeason === "christmas" ? "紫禁雪夜・聖誕特展匣" : "宮燈迎春・新春特展匣"}</h3><p>15 鎏金箔抽取一件尚未收集的限定配件。每款只會抽出一次。</p></div><button id="seasonPullButton" class="primary-button" type="button">${renderFoilAmount(15, "特展尋珍・")}</button></div><div class="season-preview-grid">${ACCESSORY_ITEMS.filter(item => item.season === app.gachaSeason).map(item => `<div class="season-preview-card"><img src="${app.accessoryArt.get(item.id) || ""}" alt=""><span>${item.name}</span>${app.store.ownedItems.includes(item.id) ? "<b>已獲得</b>" : ""}</div>`).join("")}</div>`}
    <p id="gachaResult" class="gacha-result" aria-live="polite"></p>`;
  updateFoilBalance();
  host.querySelectorAll("[data-gacha-season]").forEach(button => button.addEventListener("click", () => { app.gachaSeason = button.dataset.gachaSeason; renderGacha(); }));
  host.querySelectorAll("[data-slot-target]").forEach(button => button.addEventListener("click", () => { app.gachaSlot = button.dataset.slotTarget; renderGacha(); }));
  host.querySelectorAll("[data-pull]").forEach(button => button.addEventListener("click", () => {
    drawPermanentItem(button.dataset.pull, activePet, app.gachaSlot);
  }));
  const seasonal = byId("seasonPullButton"); if (seasonal) seasonal.addEventListener("click", drawSeasonalItem);
}
function openGacha(hint = "") {
  void loadCosmeticAssets().then(() => {
    renderGacha();
    if (typeof hint === "string" && hint) byId("gachaResult").textContent = hint;
    openModal(byId("gachaModal"));
  });
}
function rollRarity() {
  let roll = Math.random() * 100;
  for (const row of GACHA_RATES) { roll -= row.rate; if (roll < 0) return row.id; }
  return "A";
}
function grantAccessory(itemId) {
  if (!app.store.ownedItems.includes(itemId)) app.store.ownedItems.push(itemId);
}
function initGachaReveal() {
  const dialog = byId("gachaRevealModal");
  dialog.addEventListener("cancel", event => { if (app.gachaBusy) event.preventDefault(); });
  dialog.addEventListener("close", () => { if (byId("gachaModal").open) renderGacha(); });
  byId("gachaRevealContent").addEventListener("click", event => {
    const action = event.target.closest("[data-reveal-action]"); if (!action || app.gachaBusy) return;
    const item = ACCESSORY_ITEMS.find(row => row.id === action.dataset.item);
    const petId = action.dataset.pet;
    dialog.close();
    if (action.dataset.revealAction === "wardrobe" && item) {
      app.store.equipped[petId][item.slot] = item.id;
      byId("gachaModal").close();
      openWardrobe({ petId, itemId: item.id, season: item.season || "permanent" });
    }
  });
}
function animateGacha(item, petId, cost, allowDuplicate = true) {
  if (!item || app.gachaBusy || app.store.coins < cost) return;
  app.gachaBusy = true; app.store.coins -= cost; updateFoilBalance();
  const dialog = byId("gachaRevealModal"), result = byId("gachaRevealContent");
  result.innerHTML = '<div class="gacha-opening"><div class="opening-chest"><img src="' + app.gachaBoxArt + '" alt="宮廷木匣"><i></i></div><p>寶匣輕啟・珍光將現</p></div>';
  if (!dialog.open) dialog.showModal();
  window.setTimeout(() => result.querySelector(".opening-chest")?.classList.add("glowing"), 120);
  window.setTimeout(() => {
    const duplicate = app.store.ownedItems.includes(item.id);
    if (duplicate && allowDuplicate) app.store.coins += 5;
    else grantAccessory(item.id);
    updateFoilBalance(); app.gachaBusy = false;
    const rarity = item.season ? "特展" : item.rarity + "・" + (GACHA_RATES.find(row => row.id === item.rarity)?.name || "雅玩");
    const slot = ACCESSORY_SLOTS.find(row => row.id === item.slot).name;
    result.innerHTML = '<article class="gacha-prize rarity-' + (item.rarity || "season") + '">' +
      '<div class="prize-sparkles" aria-hidden="true">✦　✧　✦</div><img src="' + (app.accessoryArt.get(item.id) || "") + '" alt="' + item.name + '">' +
      '<p class="eyebrow">' + rarity + '</p><h2>' + (duplicate ? "珍品重逢" : "匣啟得珍") + '・' + item.name + '</h2><span class="prize-slot">' + slot + '</span>' +
      (duplicate && allowDuplicate ? '<p class="prize-refund">' + renderFoilAmount(5, "+", " 退還") + '</p>' : '<p>已收入雙靈獸共用圖鑑</p>') +
      '<div class="reveal-actions"><button class="primary-button" type="button" data-reveal-action="wardrobe" data-item="' + item.id + '" data-pet="' + petId + '">前往更衣室穿戴</button>' +
      '<button class="secondary-button" type="button" data-reveal-action="return">收下返回</button></div></article>';
    result.querySelector("button")?.focus();
  }, 1200);
}
function drawPermanentItem(mode, petId, slotId) {
  const cost = mode === "random" ? 10 : 20;
  if (app.store.coins < cost) { byId("gachaResult").textContent = `鎏金箔不足；目前有 ${app.store.coins} 片，修復藏品可獲得更多。`; return; }
  const slot = ACCESSORY_SLOTS.find(item => item.id === slotId);
  let pool = ACCESSORY_ITEMS.filter(item => !item.season && !item.milestone && (mode !== "slot" || (item.slot === slot?.id && !app.store.ownedItems.includes(item.id))));
  if (!pool.length) { renderGacha(); byId("gachaResult").textContent = "這個部位的常駐珍品已全部集齊。"; return; }
  if (mode === "slot") {
    const eligibleRates = GACHA_RATES.filter(row => pool.some(item => item.rarity === row.id));
    const totalRate = eligibleRates.reduce((sum, row) => sum + row.rate, 0);
    let roll = Math.random() * totalRate, rarity = eligibleRates[eligibleRates.length - 1]?.id || "A";
    for (const row of eligibleRates) { roll -= row.rate; if (roll < 0) { rarity = row.id; break; } }
    pool = pool.filter(item => item.rarity === rarity);
  } else {
    const rarity = rollRarity(), byRarity = pool.filter(item => item.rarity === rarity);
    pool = byRarity.length ? byRarity : pool.filter(item => item.rarity === "A");
  }
  const item = pool[Math.floor(Math.random() * pool.length)]; animateGacha(item, petId, cost, mode !== "slot");
}
function drawSeasonalItem() {
  const petId = app.store.activePet || "tiger", pool = ACCESSORY_ITEMS.filter(item => item.season === app.gachaSeason && !app.store.ownedItems.includes(item.id));
  if (!pool.length) { byId("gachaResult").textContent = "這個特展匣已全部收齊，限定配件不會重複抽出。"; return; }
  if (app.store.coins < 15) { byId("gachaResult").textContent = `鎏金箔不足；目前有 ${app.store.coins} 片。`; return; }
  animateGacha(pool[Math.floor(Math.random() * pool.length)], petId, 15, false);
}

function setWardrobeDrawer(open) {
  byId("wardrobeDrawer").hidden = !open;
  byId("wardrobeContent").classList.toggle("drawer-open", open);
  byId("wardrobeDrawerOpen").setAttribute("aria-expanded", String(open));
}
function wardrobeVisibleItem(item) {
  return item && (app.wardrobePreviews?.[item.slot] === item.id || app.store.equipped[app.wardrobePet]?.[item.slot] === item.id && !app.wardrobePreviews?.[item.slot]);
}
function wardrobeLayout(petId, item) {
  if (!app.store.ownedItems.includes(item.id)) {
    app.previewLayouts[item.id] ||= { ...accessoryLayout(petId, item) };
    return app.previewLayouts[item.id];
  }
  app.store.outfitLayouts[petId][item.id] ||= { ...accessoryLayout(petId, item) };
  return app.store.outfitLayouts[petId][item.id];
}
function updateWardrobeControls() {
  const item = ACCESSORY_ITEMS.find(row => row.id === app.selectedAccessory);
  const visible = wardrobeVisibleItem(item);
  const previews = Object.values(app.wardrobePreviews || {}).filter(Boolean);
  const status = byId("wardrobeStatus");
  status.textContent = previews.length ? "✨ 試穿預覽中（含未擁有飾品，離開不會保存）" : "✓ 已自動儲存目前穿搭";
  status.classList.toggle("has-preview", previews.length > 0);
  const find = byId("wardrobeFindButton");
  find.hidden = !previews.length;
  const scale = byId("wardrobeScale");
  scale.disabled = !visible;
  byId("wardrobeRemoveButton").hidden = !visible;
  byId("wardrobeResetLayoutButton").hidden = !visible;
  if (visible) {
    const layout = wardrobeLayout(app.wardrobePet, item);
    scale.min = item.slot === "base" ? "50" : "10";
    scale.max = item.slot === "base" ? "175" : "85";
    scale.value = String(layout.width);
    byId("wardrobeScaleOutput").value = Math.round(layout.width) + "%";
  } else byId("wardrobeScaleOutput").value = "—";
  byId("wardrobeDoll").querySelectorAll(".pet-layer").forEach(layer => layer.classList.toggle("selected-layer", layer.dataset.item === app.selectedAccessory));
  byId("wardrobeCatalog").querySelectorAll("[data-accessory]").forEach(button => {
    const selected = button.dataset.accessory === app.selectedAccessory;
    button.classList.toggle("selected", selected); button.setAttribute("aria-pressed", String(selected));
  });
}
function renderWardrobe() {
  const petId = app.wardrobePet, catalog = byId("wardrobeCatalog");
  byId("wardrobeCount").textContent = "已擁有 " + app.store.ownedItems.length + " / 27 件";
  byId("wardrobePets").innerHTML = Object.keys(PETS).map(id =>
    '<button class="pet-switch-tab' + (petId === id ? ' active' : '') + '" type="button" data-wardrobe-pet="' + id + '" aria-pressed="' + (petId === id) + '">' + PETS[id].name + '</button>'
  ).join("");
  byId("wardrobeSeasons").innerHTML = ACCESSORY_SEASONS.map(season =>
    '<button type="button" role="tab" aria-selected="' + (app.wardrobeSeason === season.id) + '" class="season-tab' + (app.wardrobeSeason === season.id ? ' active' : '') + '" data-wardrobe-season="' + season.id + '">' + season.name + '</button>'
  ).join("");
  const items = ACCESSORY_ITEMS.filter(item => item.season === (app.wardrobeSeason === "permanent" ? undefined : app.wardrobeSeason))
    .sort((a, b) => Number(app.store.ownedItems.includes(b.id)) - Number(app.store.ownedItems.includes(a.id)));
  const scroll = catalog.scrollTop;
  catalog.innerHTML = items.map(item => {
    const owned = app.store.ownedItems.includes(item.id);
    const equipped = app.store.equipped[petId]?.[item.slot] === item.id && !app.wardrobePreviews?.[item.slot];
    const selected = app.selectedAccessory === item.id;
    return '<button type="button" class="accessory-tile ' + (owned ? 'owned' : 'locked') + (selected ? ' selected' : '') + '" data-accessory="' + item.id + '" aria-pressed="' + selected + '">' +
      '<span class="accessory-thumb"><img src="' + (app.accessoryArt.get(item.id) || '') + '" alt="" loading="lazy"></span>' +
      '<span class="accessory-badge">' + (owned ? equipped ? '穿戴中' : '已擁有' : '🔒 未擁有') + '</span>' +
      '<span class="accessory-tile-name">' + item.name + '</span><span class="accessory-tile-state">' + (owned ? equipped ? '穿戴中' : '可穿戴' : '試穿預覽') + '</span></button>';
  }).join("");
  catalog.scrollTop = scroll;
  const stage = byId("wardrobeDoll");
  stage.replaceChildren(createPetDoll(petId, { previews: app.wardrobePreviews, interactive: true }));
  bindWardrobeDragging(stage, petId);
  updateWardrobeControls();
}
function bindWardrobeDragging(host, petId) {
  host.querySelectorAll(".draggable-layer").forEach(layer => {
    layer.addEventListener("pointerdown", event => {
      if (event.button !== 0 || !wardrobeLayerHit(layer, event)) return;
      event.preventDefault(); event.stopPropagation();
      const item = ACCESSORY_ITEMS.find(row => row.id === layer.dataset.item); if (!item) return;
      app.selectedAccessory = item.id; updateWardrobeControls();
      const layout = wardrobeLayout(petId, item), rect = host.getBoundingClientRect();
      layer.setPointerCapture(event.pointerId);
      const start = { x: event.clientX, y: event.clientY, left: layout.x, top: layout.y };
      function move(e) {
        if (!layer.hasPointerCapture(e.pointerId)) return;
        layout.x = Math.max(4, Math.min(96, start.left + (e.clientX - start.x) / rect.width * 100));
        layout.y = Math.max(4, Math.min(96, start.top + (e.clientY - start.y) / rect.height * 100));
        layer.style.left = layout.x + "%"; layer.style.top = layout.y + "%";
      }
      function end(e) {
        layer.removeEventListener("pointermove", move); layer.removeEventListener("pointerup", end); layer.removeEventListener("pointercancel", end);
        if (Math.hypot(e.clientX - start.x, e.clientY - start.y) > 3) {
          playSfx("place"); app.store.adjustmentCount += 1; checkAccessoryMilestones();
        }
        renderWardrobe();
      }
      layer.addEventListener("pointermove", move); layer.addEventListener("pointerup", end); layer.addEventListener("pointercancel", end);
    });
  });
}
const wardrobeLayerMasks = new WeakMap();
function wardrobeLayerHit(layer, event) {
  if (!layer.complete || !layer.naturalWidth) return true;
  const rect = layer.getBoundingClientRect();
  const scale = Math.min(rect.width / layer.naturalWidth, rect.height / layer.naturalHeight);
  if (!scale) return false;
  const x = Math.floor((event.clientX - rect.left - (rect.width - layer.naturalWidth * scale) / 2) / scale);
  const y = Math.floor((event.clientY - rect.top - (rect.height - layer.naturalHeight * scale) / 2) / scale);
  if (x < 0 || y < 0 || x >= layer.naturalWidth || y >= layer.naturalHeight) return false;
  let context = wardrobeLayerMasks.get(layer);
  if (!context) {
    const canvas = document.createElement("canvas");
    canvas.width = layer.naturalWidth; canvas.height = layer.naturalHeight;
    context = canvas.getContext("2d", { willReadFrequently: true });
    context.drawImage(layer, 0, 0); wardrobeLayerMasks.set(layer, context);
  }
  return context.getImageData(x, y, 1, 1).data[3] > 12;
}
function initWardrobeControls() {
  byId("wardrobeDrawerOpen").addEventListener("click", () => setWardrobeDrawer(true));
  byId("wardrobeDrawerClose").addEventListener("click", () => setWardrobeDrawer(false));
  byId("wardrobeStageArea").addEventListener("click", event => {
    const layer = event.target.closest(".pet-layer");
    if (byId("wardrobeContent").classList.contains("drawer-open") && (!layer || !wardrobeLayerHit(layer, event))) setWardrobeDrawer(false);
  });
  byId("wardrobePets").addEventListener("click", event => {
    const button = event.target.closest("[data-wardrobe-pet]"); if (!button || button.dataset.wardrobePet === app.wardrobePet) return;
    app.wardrobePet = button.dataset.wardrobePet; app.wardrobePreviews = {}; app.previewLayouts = {};
    app.selectedAccessory = Object.values(app.store.equipped[app.wardrobePet])[0] || null; renderWardrobe();
  });
  byId("wardrobeSeasons").addEventListener("click", event => {
    const button = event.target.closest("[data-wardrobe-season]"); if (!button) return;
    app.wardrobeSeason = button.dataset.wardrobeSeason; byId("wardrobeCatalog").scrollTop = 0; renderWardrobe();
  });
  byId("wardrobeCatalog").addEventListener("click", event => {
    const button = event.target.closest("[data-accessory]"); if (!button) return;
    const item = ACCESSORY_ITEMS.find(row => row.id === button.dataset.accessory); if (!item) return;
    playSfx("place"); app.selectedAccessory = item.id;
    if (app.store.ownedItems.includes(item.id)) {
      const replacingPreview = Boolean(app.wardrobePreviews[item.slot]);
      delete app.wardrobePreviews[item.slot];
      if (!replacingPreview && app.store.equipped[app.wardrobePet][item.slot] === item.id) delete app.store.equipped[app.wardrobePet][item.slot];
      else app.store.equipped[app.wardrobePet][item.slot] = item.id;
    } else if (app.wardrobePreviews[item.slot] === item.id) delete app.wardrobePreviews[item.slot];
    else app.wardrobePreviews[item.slot] = item.id;
    renderWardrobe();
  });
  byId("wardrobeRemoveButton").addEventListener("click", () => {
    const item = ACCESSORY_ITEMS.find(row => row.id === app.selectedAccessory); if (!item) return;
    if (app.wardrobePreviews[item.slot] === item.id) delete app.wardrobePreviews[item.slot];
    else if (app.store.equipped[app.wardrobePet][item.slot] === item.id) delete app.store.equipped[app.wardrobePet][item.slot];
    playSfx("place"); renderWardrobe();
  });
  byId("wardrobeResetLayoutButton").addEventListener("click", () => {
    const item = ACCESSORY_ITEMS.find(row => row.id === app.selectedAccessory); if (!item) return;
    delete app.store.outfitLayouts[app.wardrobePet][item.id]; delete app.previewLayouts[item.id]; renderWardrobe();
  });
  byId("wardrobeScale").addEventListener("input", event => {
    const item = ACCESSORY_ITEMS.find(row => row.id === app.selectedAccessory); if (!wardrobeVisibleItem(item)) return;
    const layout = wardrobeLayout(app.wardrobePet, item); layout.width = Number(event.target.value);
    byId("wardrobeScaleOutput").value = Math.round(layout.width) + "%";
    const layer = byId("wardrobeDoll").querySelector('[data-item="' + item.id + '"]');
    if (layer) { layer.style.width = layout.width + "%"; if (item.slot === "base") layer.style.height = layout.width + "%"; }
  });
  byId("wardrobeScale").addEventListener("change", () => { app.store.adjustmentCount += 1; checkAccessoryMilestones(); renderWardrobe(); });
  byId("wardrobeFindButton").addEventListener("click", () => {
    const id = Object.values(app.wardrobePreviews || {}).find(id => id === app.selectedAccessory) || Object.values(app.wardrobePreviews || {})[0];
    const item = ACCESSORY_ITEMS.find(row => row.id === id); if (!item) return;
    byId("wardrobeModal").close(); app.gachaSeason = item.season || "permanent"; openGacha(item.milestone ? ACCESSORY_GET_TEXT[item.milestone] : "");
  });
  byId("wardrobeModal").addEventListener("close", () => { setWardrobeDrawer(false); app.wardrobePreviews = {}; app.previewLayouts = {}; });
}

function openWardrobe(options = {}) {
  void loadCosmeticAssets().then(() => {
    app.wardrobePet = options.petId || app.store.activePet || app.store.unlockedPets[0] || "tiger";
    app.wardrobeSeason = options.season || "permanent"; app.wardrobePreviews = {}; app.previewLayouts = {};
    app.selectedAccessory = options.itemId || Object.values(app.store.equipped[app.wardrobePet])[0] || null;
    setWardrobeDrawer(false); renderWardrobe(); openModal(byId("wardrobeModal"));
  });
}
function grantMilestone(key, itemId) {
  if (app.store.milestones.includes(key)) return false;
  app.store.milestones.push(key); grantAccessory(itemId); return true;
}
function checkAccessoryMilestones() {
  const gifts = [];
  const jadeCount = app.store.completed.filter(id => GAME_DATA.artifacts.some(item => item.id === id && item.gallery === "jade")).length;
  if (jadeCount >= 3 && grantMilestone("jade3", "head-06")) gifts.push("《翠玉白菜》迷你髮夾");
  if (app.store.adjustmentCount >= 5 && grantMilestone("adjust5", "head-07")) gifts.push("金繼微光蓮花簪");
  return gifts;
}
function checkGalleryTourMilestone() {
  const visited = ["jade", "porcelain", "bronze"].every(gallery => GAME_DATA.artifacts.some(item => item.gallery === gallery && app.store.completed.includes(item.id)));
  return visited && grantMilestone("tour", "base-05");
}

function setCompanionLine(text) {
  const companion = byId("companion");
  if (app.store.activePet) {
    renderPetAvatar(byId("companionAvatar"), app.store.activePet);
    void loadCosmeticAssets().then(() => renderPetAvatar(byId("companionAvatar"), app.store.activePet));
  }
  byId("companionLine").textContent = text;
  companion.classList.remove("is-speaking");
  void companion.offsetWidth;
  companion.classList.add("is-speaking");
  window.clearTimeout(app.companionTimer);
  app.companionTimer = window.setTimeout(() => companion.classList.remove("is-speaking"), 2400);
}
function showReadyPrompt() {
  const prompt = byId("readyPrompt");
  if (app.store.activePet) {
    const draw = () => byId("readyMascot").replaceChildren(createPetDoll(app.store.activePet, { className: "companion-figure" }));
    draw(); void loadCosmeticAssets().then(draw);
  }
  prompt.hidden = false;
  prompt.classList.remove("ready-enter");
  void prompt.offsetWidth;
  prompt.classList.add("ready-enter");
  byId("readyContinueButton").focus({ preventScroll: true });
}
function hideReadyPrompt(returnFocus = false) {
  const prompt = byId("readyPrompt");
  prompt.hidden = true;
  prompt.classList.remove("ready-enter");
  updateFinishAvailability();
  if (returnFocus) byId("repairCanvas").focus({ preventScroll: true });
}

function drawCollectionPreview(canvas, artifact) {
  const asset = app.assetCache.get(artifact.id);
  if (!asset) { canvas.dataset.pending = "true"; return; }
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) { if (canvas.isConnected) requestAnimationFrame(() => drawCollectionPreview(canvas, artifact)); return; }
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(rect.width * dpr); canvas.height = Math.round(rect.height * dpr);
  const ctx = canvas.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, rect.width, rect.height);
  const scale = Math.min(rect.width * .78 / asset.canvas.width, rect.height * .88 / asset.canvas.height);
  const w = asset.canvas.width * scale, h = asset.canvas.height * scale;
  ctx.drawImage(asset.canvas, (rect.width - w) / 2, rect.height - h - 5, w, h);
}

function drawArtifactIllustration(artifact) {
  const canvas = document.createElement("canvas"); canvas.width = 440; canvas.height = 560;
  const ctx = canvas.getContext("2d"), color = artifact.color || "#9cae9a";
  const metal = artifact.gallery === "bronze", edge = metal ? "#3f4b39" : "#506b69";
  const fill = ctx.createLinearGradient(100, 0, 350, 520); fill.addColorStop(0, "#e9ddb9"); fill.addColorStop(.25, color); fill.addColorStop(.65, color); fill.addColorStop(1, "#384a41");
  ctx.save(); ctx.translate(0, 14); ctx.fillStyle = "#33281925"; ctx.beginPath(); ctx.ellipse(220, 497, 130, 19, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.lineWidth = 8; ctx.strokeStyle = edge; ctx.fillStyle = fill;
  ctx.beginPath();
  if (["vase", "hu"].includes(artifact.kind)) {
    ctx.moveTo(180, 85); ctx.lineTo(260, 85); ctx.lineTo(268, 148); ctx.bezierCurveTo(292, 172, 334, 185, 342, 260); ctx.bezierCurveTo(350, 358, 320, 431, 290, 464); ctx.lineTo(150, 464); ctx.bezierCurveTo(120, 429, 90, 357, 98, 260); ctx.bezierCurveTo(106, 185, 148, 172, 172, 148); ctx.closePath();
  } else if (["basin", "bowl"].includes(artifact.kind)) {
    ctx.moveTo(75, 175); ctx.quadraticCurveTo(220, 205, 365, 175); ctx.lineTo(340, 327); ctx.quadraticCurveTo(320, 421, 220, 430); ctx.quadraticCurveTo(120, 421, 100, 327); ctx.closePath();
  } else if (artifact.kind === "pillow") {
    ctx.moveTo(78, 320); ctx.quadraticCurveTo(82, 248, 145, 260); ctx.quadraticCurveTo(208, 215, 273, 257); ctx.quadraticCurveTo(356, 240, 366, 320); ctx.lineTo(355, 392); ctx.quadraticCurveTo(333, 433, 220, 427); ctx.quadraticCurveTo(107, 435, 85, 393); ctx.closePath();
  } else if (["ding", "fangzun"].includes(artifact.kind)) {
    ctx.moveTo(145, 95); ctx.lineTo(295, 95); ctx.lineTo(310, 158); ctx.lineTo(348, 177); ctx.lineTo(333, 370); ctx.lineTo(300, 415); ctx.lineTo(140, 415); ctx.lineTo(107, 370); ctx.lineTo(92, 177); ctx.lineTo(130, 158); ctx.closePath();
  } else {
    ctx.moveTo(96, 316); ctx.quadraticCurveTo(112, 242, 205, 244); ctx.lineTo(280, 266); ctx.lineTo(313, 226); ctx.lineTo(350, 214); ctx.lineTo(330, 292); ctx.quadraticCurveTo(367, 331, 330, 365); ctx.lineTo(301, 365); ctx.lineTo(294, 439); ctx.lineTo(266, 439); ctx.lineTo(249, 367); ctx.lineTo(169, 368); ctx.lineTo(147, 441); ctx.lineTo(118, 437); ctx.lineTo(128, 358); ctx.closePath();
  }
  ctx.fill(); ctx.stroke();
  ctx.save(); ctx.clip();
  ctx.strokeStyle = metal ? "#d8bc74aa" : "#dce8d4bb"; ctx.lineWidth = 3;
  for (let y = 190; y < 410; y += 34) { ctx.beginPath(); ctx.moveTo(100, y); ctx.bezierCurveTo(175, y - 15, 260, y + 15, 345, y); ctx.stroke(); }
  if (!metal && artifact.kind !== "bowl" && artifact.kind !== "basin") {
    ctx.strokeStyle = "#e7d18a"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(220, 190); ctx.bezierCurveTo(170, 228, 263, 254, 205, 302); ctx.bezierCurveTo(166, 340, 255, 359, 210, 410); ctx.stroke();
  }
  for (let x = 130; x < 330; x += 33) { ctx.fillStyle = metal ? "#d7bd79" : "#e8ebd9"; ctx.beginPath(); ctx.arc(x, 300 + Math.sin(x) * 10, 5, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
  ctx.strokeStyle = edge; ctx.lineWidth = 7;
  if (["vase", "hu"].includes(artifact.kind)) { ctx.beginPath(); ctx.ellipse(220, 85, 42, 11, 0, 0, Math.PI * 2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(154, 466); ctx.quadraticCurveTo(220, 480, 286, 466); ctx.stroke(); }
  if (artifact.kind === "ding" || artifact.kind === "fangzun") { ctx.beginPath(); ctx.moveTo(145, 416); ctx.lineTo(132, 470); ctx.moveTo(295, 416); ctx.lineTo(308, 470); ctx.stroke(); ctx.beginPath(); ctx.ellipse(112, 205, 24, 53, 0, 0, Math.PI * 2); ctx.ellipse(328, 205, 24, 53, 0, 0, Math.PI * 2); ctx.stroke(); }
  if (artifact.kind === "basin" || artifact.kind === "bowl") { ctx.beginPath(); ctx.ellipse(220, 177, 145, 23, 0, 0, Math.PI * 2); ctx.stroke(); }
  if (artifact.kind === "ox") { ctx.strokeStyle = "#d9c681"; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(325, 232); ctx.quadraticCurveTo(365, 179, 345, 166); ctx.moveTo(312, 230); ctx.quadraticCurveTo(294, 178, 310, 168); ctx.stroke(); }
  return canvas;
}

function loadArtifactImage(artifact) {
  if (app.assetCache.has(artifact.id)) return Promise.resolve(app.assetCache.get(artifact.id));
  if (assetPromises.has(artifact.id)) return assetPromises.get(artifact.id);
  const loading = new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      try {
        const processed = removeExternalWhite(image);
        const item = { ...processed };
        item.cells = makeVoronoiCells(item.canvas, artifact.slices);
        app.assetCache.set(artifact.id, item);
        resolve(item);
      } catch (error) { reject(error); }
    };
    image.onerror = () => {
      const canvas = drawArtifactIllustration(artifact);
      const item = { image: null, canvas, width: canvas.width, height: canvas.height, cells: makeVoronoiCells(canvas, artifact.slices), generated: true };
      app.assetCache.set(artifact.id, item); resolve(item);
    };
    image.src = encodeURI(`./assets/${artifact.image}`);
  });
  assetPromises.set(artifact.id, loading);
  return loading.finally(() => assetPromises.delete(artifact.id));
}

/* Flood-fill only near-white pixels connected to the JPG's outside edge. */
function removeExternalWhite(image) {
  const raw = document.createElement("canvas"); raw.width = image.naturalWidth; raw.height = image.naturalHeight;
  const rawContext = raw.getContext("2d", { willReadFrequently: true });
  rawContext.drawImage(image, 0, 0);
  const w = raw.width, h = raw.height, data = rawContext.getImageData(0, 0, w, h).data;
  const total = w * h, queue = new Int32Array(total), visited = new Uint8Array(total);
  let read = 0, write = 0;
  const isWhite = index => data[index * 4] > 240 && data[index * 4 + 1] > 240 && data[index * 4 + 2] > 240;
  const add = pixel => {
    if (pixel < 0 || pixel >= total || visited[pixel] || !isWhite(pixel)) return;
    visited[pixel] = 1; queue[write++] = pixel;
  };
  for (let x = 0; x < w; x++) { add(x); add((h - 1) * w + x); }
  for (let y = 0; y < h; y++) { add(y * w); add(y * w + w - 1); }
  while (read < write) {
    const p = queue[read++], x = p % w;
    const idx = p * 4; data[idx + 3] = 0;
    if (x > 0) add(p - 1); if (x < w - 1) add(p + 1);
    if (p >= w) add(p - w); if (p < total - w) add(p + w);
  }
  const edge = new Uint8Array(total);
  for (let p = 0; p < total; p++) {
    if (visited[p]) continue;
    const x = p % w;
    if ((x > 0 && visited[p - 1]) || (x < w - 1 && visited[p + 1]) || (p >= w && visited[p - w]) || (p < total - w && visited[p + w])) edge[p] = 1;
  }
  for (let p = 0; p < total; p++) if (edge[p]) {
    const i = p * 4, r = data[i], g = data[i + 1], b = data[i + 2];
    const alpha = Math.max(.12, Math.min(1, (255 - Math.min(r, g, b)) / 20));
    if (alpha < 1) {
      data[i] = Math.max(0, Math.min(255, (r - 255 * (1 - alpha)) / alpha));
      data[i + 1] = Math.max(0, Math.min(255, (g - 255 * (1 - alpha)) / alpha));
      data[i + 2] = Math.max(0, Math.min(255, (b - 255 * (1 - alpha)) / alpha));
      data[i + 3] = Math.round(data[i + 3] * alpha);
    }
  }
  rawContext.putImageData(new ImageData(data, w, h), 0, 0);
  const pixels = rawContext.getImageData(0, 0, w, h).data;
  let minX = w, minY = h, maxX = 0, maxY = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (pixels[(y * w + x) * 4 + 3] > 6) {
    if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y;
  }
  if (minX > maxX || minY > maxY) throw new Error("圖片去背後沒有找到文物。");
  const pad = Math.max(8, Math.round(Math.max(maxX - minX + 1, maxY - minY + 1) * .035));
  const sx = Math.max(0, minX - pad), sy = Math.max(0, minY - pad);
  const sw = Math.min(w, maxX + pad + 1) - sx, sh = Math.min(h, maxY + pad + 1) - sy;
  const cropped = document.createElement("canvas"); cropped.width = sw; cropped.height = sh;
  cropped.getContext("2d").drawImage(raw, sx, sy, sw, sh, 0, 0, sw, sh);
  return { canvas: cropped, width: sw, height: sh };
}

function makeVoronoiCells(imageCanvas, count) {
  const width = imageCanvas.width, height = imageCanvas.height;
  const imageData = imageCanvas.getContext("2d", { willReadFrequently: true }).getImageData(0, 0, width, height).data;
  const opaque = [];
  for (let y = 0; y < height; y += 2) for (let x = 0; x < width; x += 2) if (imageData[(y * width + x) * 4 + 3] > 40) opaque.push({ x: x + .5, y: y + .5 });
  const points = [];
  const minDistance = Math.min(width, height) * .105;
  for (let tries = 0; points.length < count && tries < count * 6000; tries++) {
    const candidate = opaque[Math.floor(Math.random() * opaque.length)];
    if (points.every(point => Math.hypot(point.x - candidate.x, point.y - candidate.y) > minDistance)) points.push(candidate);
  }
  while (points.length < count) {
    const candidate = opaque[Math.floor(Math.random() * opaque.length)];
    points.push({ x: candidate.x + Math.random(), y: candidate.y + Math.random() });
  }
  const rawCells = points.map((seed, index) => {
    let polygon = [{ x: 0, y: 0 }, { x: width, y: 0 }, { x: width, y: height }, { x: 0, y: height }];
    for (let j = 0; j < points.length; j++) if (j !== index) polygon = clipToBisector(polygon, seed, points[j]);
    return { index, seed, polygon };
  });
  const edgeCache = new Map();
  const cells = rawCells.map(({ index, seed, polygon: straightPolygon }) => {
    const polygon = [];
    for (let i = 0; i < straightPolygon.length; i++) {
      const a = straightPolygon[i], b = straightPolygon[(i + 1) % straightPolygon.length];
      const edge = makeShardedEdge(a, b, width, height, edgeCache);
      polygon.push(...edge.slice(0, -1));
    }
    const xs = polygon.map(point => point.x), ys = polygon.map(point => point.y);
    const bounds = { x: Math.max(0, Math.floor(Math.min(...xs))), y: Math.max(0, Math.floor(Math.min(...ys))),
      right: Math.min(width, Math.ceil(Math.max(...xs))), bottom: Math.min(height, Math.ceil(Math.max(...ys))) };
    const pieceCanvas = document.createElement("canvas"); pieceCanvas.width = Math.max(1, bounds.right - bounds.x); pieceCanvas.height = Math.max(1, bounds.bottom - bounds.y);
    const context = pieceCanvas.getContext("2d"); context.save(); context.beginPath();
    polygon.forEach((point, k) => k ? context.lineTo(point.x - bounds.x, point.y - bounds.y) : context.moveTo(point.x - bounds.x, point.y - bounds.y));
    context.closePath(); context.clip(); context.drawImage(imageCanvas, -bounds.x, -bounds.y); context.restore();
    const glowCanvas = document.createElement("canvas"); glowCanvas.width = pieceCanvas.width; glowCanvas.height = pieceCanvas.height;
    const glowContext = glowCanvas.getContext("2d"); glowContext.beginPath();
    polygon.forEach((point, k) => k ? glowContext.lineTo(point.x - bounds.x, point.y - bounds.y) : glowContext.moveTo(point.x - bounds.x, point.y - bounds.y));
    glowContext.closePath(); glowContext.strokeStyle = "#80500b"; glowContext.lineWidth = 12; glowContext.lineJoin = "round"; glowContext.stroke();
    glowContext.globalCompositeOperation = "destination-in"; glowContext.drawImage(pieceCanvas, 0, 0);
    const seamCanvas = document.createElement("canvas"); seamCanvas.width = pieceCanvas.width; seamCanvas.height = pieceCanvas.height;
    const seamContext = seamCanvas.getContext("2d"); seamContext.beginPath();
    polygon.forEach((point, k) => k ? seamContext.lineTo(point.x - bounds.x, point.y - bounds.y) : seamContext.moveTo(point.x - bounds.x, point.y - bounds.y));
    seamContext.closePath(); seamContext.strokeStyle = "#FFE487"; seamContext.lineWidth = 5; seamContext.lineJoin = "round"; seamContext.stroke();
    seamContext.globalCompositeOperation = "destination-in"; seamContext.drawImage(pieceCanvas, 0, 0);
    return { index, seed, polygon, bounds, canvas: pieceCanvas, seamCanvas, glowCanvas, placed: false, traySlot: null, x: null, y: null };
  });
  return cells;
}
function makeShardedEdge(start, end, width, height, edgeCache) {
  const round = point => ({ x: Number(point.x.toFixed(3)), y: Number(point.y.toFixed(3)) });
  const p1 = round(start), p2 = round(end);
  const keyOf = point => `${point.x},${point.y}`;
  const forward = keyOf(p1) <= keyOf(p2), a = forward ? p1 : p2, b = forward ? p2 : p1;
  const key = `${keyOf(a)}|${keyOf(b)}`;
  if (!edgeCache.has(key)) {
    const dx = b.x - a.x, dy = b.y - a.y, length = Math.hypot(dx, dy);
    const pieces = Math.max(2, Math.min(9, Math.round(length / 38)));
    const amplitude = Math.min(13, Math.min(width, height) * .025);
    let hash = 2166136261;
    for (let i = 0; i < key.length; i++) hash = Math.imul(hash ^ key.charCodeAt(i), 16777619);
    const random = () => { hash = Math.imul(hash ^ hash >>> 15, 1 | hash); hash ^= hash + Math.imul(hash ^ hash >>> 7, 61 | hash); return ((hash ^ hash >>> 14) >>> 0) / 4294967296; };
    const path = [a];
    if (length > 26) for (let i = 1; i < pieces; i++) {
      const t = i / pieces, offset = (random() - .5) * 2 * amplitude * Math.sin(Math.PI * t);
      path.push({ x: a.x + dx * t - dy / length * offset, y: a.y + dy * t + dx / length * offset });
    }
    path.push(b); edgeCache.set(key, path);
  }
  const path = edgeCache.get(key);
  return forward ? path : [...path].reverse();
}
function clipToBisector(polygon, a, b) {
  if (!polygon.length) return [];
  const A = 2 * (b.x - a.x), B = 2 * (b.y - a.y), C = b.x * b.x + b.y * b.y - a.x * a.x - a.y * a.y;
  const value = point => A * point.x + B * point.y - C;
  const output = [];
  for (let i = 0; i < polygon.length; i++) {
    const start = polygon[i], end = polygon[(i + 1) % polygon.length], ds = value(start), de = value(end);
    const startInside = ds <= .0001, endInside = de <= .0001;
    if (startInside && endInside) output.push(end);
    else if (startInside && !endInside) output.push(intersectLine(start, end, ds, de));
    else if (!startInside && endInside) { output.push(intersectLine(start, end, ds, de)); output.push(end); }
  }
  return output;
}
function intersectLine(start, end, dStart, dEnd) {
  const t = dStart / (dStart - dEnd);
  return { x: start.x + (end.x - start.x) * t, y: start.y + (end.y - start.y) * t };
}

async function enterWorkbench(artifact) {
  app.current = artifact; app.reference = false; app.pointer = null; app.game = null; app.canvasSize = { width: 0, height: 0 };
  byId("finishButton").disabled = true; byId("petNudge").hidden = true;
  showScreen("workbench");
  byId("artifactTitle").textContent = artifact.name;
  byId("artifactPeriod").textContent = `${artifact.period} · 修復工作台`;
  byId("repairStatus").textContent = "修復進行中"; byId("repairStatus").classList.remove("ready");
  byId("referenceButton").setAttribute("aria-pressed", "false");
  setCompanionLine(GAME_DATA.nodes.T.T1);
  void loadCosmeticAssets();
  try {
    const asset = await loadArtifactImage(artifact);
    asset.cells.forEach(cell => { cell.placed = false; cell.hasBeenPlaced = false; cell.x = null; cell.y = null; cell.screenRect = null; cell.trayRect = null; cell.grabs = 0; cell.repositions = 0; cell.dragSeconds = 0; });
    app.game = { cells: asset.cells, readySeen: false, readyAt: 0, startedAt: Date.now(), postReadyAdjustments: 0, removedAfterReady: 0, triggerT2: false, triggerT3: false, triggerT4: false, moved: 0, finishing: false };
    resizeRepairCanvas();
    byId("petNudge").hidden = true; byId("finishButton").disabled = true;
    if (!app.tutorialSeen) { openModal(byId("tutorialModal")); app.tutorialSeen = true; }
  } catch (error) {
    app.game = null;
    showMessage(`${error.message}\n\n請確認 assets 資料夾內保留對應的文物圖片，再重新進入修復室。`, "圖片載入提醒");
  }
}

function resizeRepairCanvas() {
  const canvas = byId("repairCanvas"), rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const dpr = Math.min(2.5, window.devicePixelRatio || 1);
  canvas.width = Math.round(rect.width * dpr); canvas.height = Math.round(rect.height * dpr);
  const previous = app.canvasSize;
  if (app.game && previous.width && previous.height) app.game.cells.forEach(cell => {
    if (cell.placed) { cell.x *= rect.width / previous.width; cell.y *= rect.height / previous.height; }
  });
  app.canvasSize = { width: rect.width, height: rect.height, dpr };
  const asset = app.current && app.assetCache.get(app.current.id);
  if (asset && app.game) {
    const W = rect.width, H = rect.height, boardBottom = H * .655, scale = Math.min(W * .7 / asset.width, boardBottom * .8 / asset.height);
    const w = asset.width * scale, h = asset.height * scale;
    app.game.pieceScale = scale;
    app.game.boardBottom = boardBottom;
    app.game.referenceRect = { x: (W - w) / 2, y: (boardBottom - h) / 2, w, h };
    app.game.cells.forEach(cell => { cell.targetX = app.game.referenceRect.x + (cell.bounds.x + cell.bounds.right) / 2 * scale; cell.targetY = app.game.referenceRect.y + (cell.bounds.y + cell.bounds.bottom) / 2 * scale; });
    arrangeTray(app.game.cells, W, H);
  }
  app.pointer = null;
  drawWorkbench();
}
function arrangeTray(cells, W, H) {
  if (!cells) return;
  const count = cells.length, cols = count <= 5 ? count : 4, rows = Math.ceil(count / cols);
  const top = H * .69, bottom = H - 3, bandH = (bottom - top) / rows;
  cells.forEach((cell, index) => {
    const row = Math.floor(index / cols), col = index % cols, rowStart = row * cols;
    const inRow = Math.min(cols, count - rowStart), cellW = W / inRow, x = col * cellW;
    cell.traySlot = { x: x + 2, y: top + row * bandH + 2, w: cellW - 4, h: bandH - 4 };
  });
}
function drawWorkbench() {
  const canvas = byId("repairCanvas"), { width: W, height: H, dpr } = app.canvasSize;
  if (!canvas || !W || !H) return;
  const ctx = canvas.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = "#1C3026"; ctx.fillRect(0, 0, W, H);
  const vignette = ctx.createRadialGradient(W / 2, H * .39, Math.min(W, H) * .08, W / 2, H * .4, Math.max(W, H) * .75);
  vignette.addColorStop(0, "#2c4d3d"); vignette.addColorStop(1, "#14251d"); ctx.fillStyle = vignette; ctx.fillRect(0, 0, W, H);
  if (!app.game || !app.current) return;
  const asset = app.assetCache.get(app.current.id), boardBottom = app.game.boardBottom;
  if (!asset || !boardBottom) return;
  ctx.save(); ctx.fillStyle = "#f2e9d755"; ctx.font = "11px 'Noto Serif TC', serif"; ctx.textAlign = "center"; ctx.fillText("宣紙托盤", W / 2, H * .69 - 7); ctx.restore();
  ctx.save(); ctx.fillStyle = "#f4efe609"; ctx.fillRect(0, H * .69, W, H * .31); ctx.strokeStyle = "#c5a05966"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, H * .69); ctx.lineTo(W, H * .69); ctx.stroke(); ctx.restore();
  if (app.reference) {
    const ref = app.game.referenceRect;
    ctx.save(); ctx.globalAlpha = .16; ctx.drawImage(asset.canvas, ref.x, ref.y, ref.w, ref.h); ctx.restore();
  }
  const draggingCell = app.pointer?.cell || null;
  app.game.cells.forEach(cell => { if (cell.placed && cell !== draggingCell) drawCellOnBoard(ctx, cell, app.game.pieceScale, false); });
  if (draggingCell) drawCellOnBoard(ctx, draggingCell, app.game.pieceScale, true);
  const cells = app.game.cells;
  cells.forEach(cell => {
    if (cell.placed && cell !== draggingCell) return;
    if (cell === draggingCell) return;
    drawTrayPiece(ctx, cell);
  });
}
function drawCellOnBoard(ctx, cell, scale, dragging) {
  if (!Number.isFinite(cell.x) || !Number.isFinite(cell.y)) return;
  const w = cell.canvas.width * scale, h = cell.canvas.height * scale, dx = cell.x - w / 2, dy = cell.y - h / 2;
  ctx.save(); ctx.globalAlpha = dragging ? .94 : 1;
  ctx.shadowColor = dragging ? "#050a078c" : "#e6b84e9c"; ctx.shadowBlur = dragging ? 13 : 3; ctx.shadowOffsetY = dragging ? 4 : 0;
  ctx.drawImage(cell.canvas, dx, dy, w, h);
  ctx.shadowBlur = dragging ? 7 : 5; ctx.drawImage(cell.seamCanvas, dx, dy, w, h); ctx.restore();
  cell.screenRect = { x: dx, y: dy, w, h };
}
function drawTrayPiece(ctx, cell) {
  const slot = cell.traySlot; if (!slot) return;
  ctx.save(); ctx.fillStyle = "#f4efe60b"; ctx.fillRect(slot.x, slot.y, slot.w, slot.h);
  ctx.strokeStyle = "#e1c78545"; ctx.setLineDash([2, 4]); ctx.lineWidth = 1; ctx.strokeRect(slot.x + 1, slot.y + 1, slot.w - 2, slot.h - 2);
  const maxW = slot.w * .75, maxH = slot.h * .71, scale = Math.min(maxW / cell.canvas.width, maxH / cell.canvas.height);
  const w = cell.canvas.width * scale, h = cell.canvas.height * scale, x = slot.x + (slot.w - w) / 2, y = slot.y + (slot.h - h) / 2;
  ctx.shadowColor = "#080e0a99"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; ctx.drawImage(cell.canvas, x, y, w, h); ctx.shadowBlur = 1; ctx.drawImage(cell.seamCanvas, x, y, w, h); ctx.restore();
  cell.trayRect = { x: slot.x, y: slot.y, w: slot.w, h: slot.h, pieceX: x, pieceY: y, pieceW: w, pieceH: h };
}

const PET_NUDGE_LINES = [
  "再往裡推，這道漂亮的金線就要被擠沒囉！",
  "剛剛那個角度其實很有韻味耶，要不要試著放過它？",
  "我覺得它已經很動人啦，留一點空隙也很好看。"
];
function showPetNudge(x, y) {
  const nudge = byId("petNudge"), wrap = byId("canvasWrap"), width = wrap.clientWidth, height = wrap.clientHeight;
  app.nudgeCycle = (app.nudgeCycle || 0) + 1;
  byId("petNudgeText").textContent = PET_NUDGE_LINES[(app.nudgeCycle - 1) % PET_NUDGE_LINES.length];
  const avatar = byId("petNudgeAvatar"); avatar.replaceChildren(createPetDoll(app.store.activePet || "tiger", { className: "nudge-doll" }));
  nudge.style.left = `${Math.max(8, Math.min(width - 205, x + 18))}px`;
  nudge.style.top = `${Math.max(8, Math.min(height - 78, y - 65))}px`;
  nudge.hidden = false; nudge.classList.remove("nudge-pop"); void nudge.offsetWidth; nudge.classList.add("nudge-pop");
  window.clearTimeout(app.nudgeTimer); app.nudgeTimer = window.setTimeout(() => { nudge.hidden = true; }, 4400);
  void loadCosmeticAssets().then(() => { if (!nudge.hidden) avatar.replaceChildren(createPetDoll(app.store.activePet || "tiger", { className: "nudge-doll" })); });
}
function updateFinishAvailability() {
  const ready = Boolean(app.game?.cells?.length && app.game.cells.every(cell => cell.placed));
  const promptOpen = Boolean(byId("readyPrompt") && !byId("readyPrompt").hidden);
  byId("finishButton").disabled = !ready || promptOpen || Boolean(app.game?.finishing);
}

function pointerDown(event) {
  if (!app.game || !app.current || event.button !== 0) return;
  const canvas = byId("repairCanvas"), rect = canvas.getBoundingClientRect(), x = event.clientX - rect.left, y = event.clientY - rect.top;
  const cells = app.game.cells;
  let cell = null;
  for (let i = cells.length - 1; i >= 0; i--) {
    const item = cells[i], box = item.screenRect;
    if (item.placed && box && x >= box.x - 8 && x <= box.x + box.w + 8 && y >= box.y - 8 && y <= box.y + box.h + 8) { cell = item; break; }
  }
  if (!cell) for (const item of cells) {
    const box = item.trayRect;
    if (!item.placed && box && x >= box.x && x <= box.x + box.w && y >= box.y && y <= box.y + box.h) { cell = item; break; }
  }
  if (!cell) return;
  playSfx("place");
  event.preventDefault(); canvas.setPointerCapture(event.pointerId);
  const reposition = Boolean(cell.hasBeenPlaced && app.game.readySeen);
  app.pointer = { id: event.pointerId, cell, x, y, wasPlaced: cell.placed, reposition, startedAt: performance.now(), startX: x, startY: y,
    originalX: cell.x, originalY: cell.y, offsetX: cell.placed ? x - cell.x : 0, offsetY: cell.placed ? y - cell.y : 0 };
  if (reposition) {
    cell.grabs = (cell.grabs || 0) + 1;
    if (cell.grabs === 3) showPetNudge(x, y);
  }
  if (!cell.placed) { cell.x = x; cell.y = y; }
  drawWorkbench();
}
function pointerMove(event) {
  if (!app.pointer || app.pointer.id !== event.pointerId) return;
  event.preventDefault(); const rect = byId("repairCanvas").getBoundingClientRect();
  app.pointer.x = event.clientX - rect.left; app.pointer.y = event.clientY - rect.top;
  app.pointer.cell.x = app.pointer.wasPlaced ? app.pointer.x - app.pointer.offsetX : app.pointer.x;
  app.pointer.cell.y = app.pointer.wasPlaced ? app.pointer.y - app.pointer.offsetY : app.pointer.y;
  drawWorkbench();
}
function pointerUp(event) {
  if (!app.pointer || app.pointer.id !== event.pointerId) return;
  playSfx("place");
  const drag = app.pointer, cell = drag.cell, moved = Math.hypot(drag.x - drag.startX, drag.y - drag.startY) > 7;
  const trayTop = app.canvasSize.height * .69;
  if (drag.wasPlaced && moved && drag.y >= trayTop) {
    cell.placed = false;
    cell.x = null; cell.y = null;
    if (app.game.readySeen) app.game.removedAfterReady += 1;
  } else if (drag.wasPlaced) {
    cell.placed = true;
    if (moved) registerPlacement();
  } else if (moved && drag.y < trayTop) {
    const scale = app.game.pieceScale, halfW = cell.canvas.width * scale / 2, halfH = cell.canvas.height * scale / 2;
    cell.x = Math.max(halfW, Math.min(app.canvasSize.width - halfW, drag.x));
    cell.y = Math.max(halfH, Math.min(app.game.boardBottom - halfH, drag.y));
    cell.placed = true;
    registerPlacement();
  } else {
    cell.placed = false; cell.x = null; cell.y = null;
  }
  if (drag.reposition && moved) {
    cell.repositions += 1;
    cell.dragSeconds += Math.max(0, (performance.now() - drag.startedAt) / 1000);
    app.game.postReadyAdjustments += 1;
    if (app.game.postReadyAdjustments >= 2 && !app.game.triggerT4) { app.game.triggerT4 = true; setCompanionLine(GAME_DATA.nodes.T.T4); }
  }
  app.pointer = null; drawWorkbench();
  updateFinishAvailability();
}
function registerPlacement() {
  app.game.moved += 1;
  const allPiecesOnCanvas = app.game.cells.every(cell => cell.placed);
  if (allPiecesOnCanvas && !app.game.readyAt) app.game.readyAt = Date.now();
  if (!app.game.triggerT2) { app.game.triggerT2 = true; setCompanionLine(GAME_DATA.nodes.T.T2); }
  if (!app.game.triggerT3 && allPiecesOnCanvas) {
    app.game.triggerT3 = true; app.game.readySeen = true;
    setCompanionLine(GAME_DATA.nodes.T.T3);
    byId("repairStatus").textContent = "已可呈現"; byId("repairStatus").classList.add("ready");
    showReadyPrompt();
  }
  app.game.cells.forEach(cell => { if (cell.placed) cell.hasBeenPlaced = true; });
  updateFinishAvailability();
}
function pointerCancel(event) {
  if (!app.pointer) return;
  playSfx("place");
  if (app.pointer.wasPlaced) {
    app.pointer.cell.placed = true; app.pointer.cell.x = app.pointer.originalX; app.pointer.cell.y = app.pointer.originalY;
  } else { app.pointer.cell.placed = false; app.pointer.cell.x = null; app.pointer.cell.y = null; }
  app.pointer = null; drawWorkbench();
}
function finishWorkbench() {
  if (!app.current || !app.game || app.game.finishing || !app.game.cells.every(cell => cell.placed)) return;
  playSfx("stamp");
  app.game.finishing = true; app.game.finishedAt = Date.now(); updateFinishAvailability();
  hideReadyPrompt();
  setCompanionLine(GAME_DATA.nodes.T.T5);
  const adjustSeconds = Math.max(0, (app.game.finishedAt - app.game.readyAt) / 1000);
  const maxRepositions = Math.max(0, ...app.game.cells.map(cell => cell.repositions || 0));
  const longestDrag = Math.max(0, ...app.game.cells.map(cell => cell.dragSeconds || 0));
  const offsets = app.game.cells.map(cell => ({ x: cell.x - cell.targetX, y: cell.y - cell.targetY }));
  const driftX = offsets.reduce((sum, offset) => sum + offset.x, 0) / offsets.length;
  const driftY = offsets.reduce((sum, offset) => sum + offset.y, 0) / offsets.length;
  const hasGaps = offsets.some(offset => Math.hypot(offset.x - driftX, offset.y - driftY) > Math.max(2, Math.min(app.canvasSize.width, app.canvasSize.height) * .006));
  const calm = maxRepositions <= 2 && longestDrag <= 15 && adjustSeconds <= 12;
  const seal = calm ? "恰到好處" : "匠心獨運";
  let behavior = hasGaps ? "B4" : (maxRepositions >= 3 || longestDrag > 15 || adjustSeconds > 15 ? "B3" : (maxRepositions > 0 || adjustSeconds > 2 ? "B2" : "B1"));
  const overlay = byId("sealOverlay"); byId("sealMark").textContent = seal;
  overlay.hidden = false; overlay.classList.remove("seal-stamping"); void overlay.offsetWidth; overlay.classList.add("seal-stamping");
  window.setTimeout(() => {
    overlay.hidden = true;
    finishWorkbenchRecord({ adjustSeconds, maxRepositions, longestDrag, hasGaps, calm, seal, behavior });
  }, 600);
}

function finishWorkbenchRecord(metrics) {
  if (!app.game || !app.current) return;
  const { adjustSeconds, maxRepositions, longestDrag, hasGaps, calm, seal, behavior } = metrics;
  const placed = app.game.cells.filter(cell => cell.placed).length;
  const entry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    artifactId: app.current.id, direction: app.direction || "A0", behavior,
    placed, total: app.game.cells.length,
    placedIndices: app.game.cells.filter(cell => cell.placed).map(cell => cell.index),
    placementSeconds: Math.max(0, (app.game.readyAt - app.game.startedAt) / 1000), adjustmentSeconds: adjustSeconds,
    maxRepositions, longestDragSeconds: longestDrag, hasGaps, seal,
    layout: { width: app.canvasSize.width, height: app.canvasSize.height, pieceScale: app.game.pieceScale,
      placements: app.game.cells.filter(cell => cell.placed).map(cell => ({ index: cell.index, x: cell.x, y: cell.y })) },
    timestamp: new Date().toISOString()
  };
  entry.foilEarned = calm ? 15 : 10;
  entry.milestones = [];
  app.store.coins += entry.foilEarned;
  app.pendingResult = entry;
  app.store.completed = [...new Set([...app.store.completed, app.current.id])];
  if (behavior === "B4" && grantMilestone("b4", "base-07")) entry.milestones.push("金繼留白小畫框背景");
  if (checkGalleryTourMilestone()) entry.milestones.push("三館巡禮紀念底座");
  entry.milestones.push(...checkAccessoryMilestones());
  app.store.history.push(entry); app.store.history = app.store.history.slice(-100); saveStore();
  renderResult(entry); showScreen("result");
}

function renderResult(entry) {
  const artifact = GAME_DATA.artifacts.find(item => item.id === entry.artifactId);
  const role = ROLE_DATA[entry.direction] || ROLE_DATA.A0;
  byId("resultArtifactName").textContent = artifact.name;
  byId("resultPersonaPortrait").replaceChildren(makeRoleImage(entry.direction));
  byId("resultPersonaAdjective").textContent = `${role.adjective}之心`;
  byId("resultPersonaName").textContent = `${role.adjective}的${role.name}`;
  byId("resultPoem").textContent = artifact.poem;
  byId("resultActionReview").textContent = GAME_DATA.nodes.B[entry.behavior];
  byId("resultDirectionReview").textContent = GAME_DATA.nodes.A[entry.direction] || GAME_DATA.nodes.A.A0;
  byId("resultFact").textContent = artifact.fact;
  byId("placementTime").textContent = `落子期 ${Math.round(entry.placementSeconds || 0)}s`;
  byId("adjustmentTime").textContent = `微調期 ${Math.round(entry.adjustmentSeconds || 0)}s`;
  const totalTime = Math.max(1, (entry.placementSeconds || 0) + (entry.adjustmentSeconds || 0));
  byId("placementSegment").style.width = `${(entry.placementSeconds || 0) / totalTime * 100}%`;
  byId("adjustmentSegment").style.width = `${(entry.adjustmentSeconds || 0) / totalTime * 100}%`;
  byId("metricRepositions").textContent = `${entry.maxRepositions || 0} 次`;
  byId("metricLongestDrag").textContent = `${(entry.longestDragSeconds || 0).toFixed(1)} 秒`;
  byId("sealTitle").textContent = entry.seal || (entry.foilEarned === 15 ? "恰到好處" : "匠心獨運");
  byId("foilAmount").innerHTML = renderFoilAmount(entry.foilEarned, "+");
  byId("foilMilestones").textContent = entry.milestones.length ? `✦ ${entry.milestones.join("、")}` : "";
  byId("nextArtifactButton").textContent = "前往下一件 ›";
  byId("resultCanvas").closest(".result-art-wrap").classList.toggle("has-gaps", Boolean(entry.hasGaps));
  drawResultArtwork(artifact, entry);
}
function drawResultArtwork(artifact, entry) {
  const targetCanvas = byId("resultCanvas"), rect = targetCanvas.getBoundingClientRect();
  if (!rect.width || !rect.height) { requestAnimationFrame(() => drawResultArtwork(artifact, entry)); return; }
  const asset = app.assetCache.get(artifact.id); if (!asset) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1); targetCanvas.width = Math.round(rect.width * dpr); targetCanvas.height = Math.round(rect.height * dpr);
  const ctx = targetCanvas.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, rect.width, rect.height);
  ctx.fillStyle = "#a99a7d"; ctx.fillRect(0, 0, rect.width, rect.height);
  const layout = entry.layout || { pieceScale: app.game?.pieceScale || 1, placements: [] };
  const pieces = (layout.placements || []).map(placement => {
    const cell = asset.cells[placement.index];
    if (!cell) return null;
    const width = cell.canvas.width * layout.pieceScale, height = cell.canvas.height * layout.pieceScale;
    return { cell, x: placement.x, y: placement.y, width, height };
  }).filter(Boolean);
  if (!pieces.length) {
    const scale = Math.min(rect.width * .72 / asset.width, rect.height * .72 / asset.height);
    ctx.save(); ctx.globalAlpha = .42;
    ctx.drawImage(asset.canvas, (rect.width - asset.width * scale) / 2, (rect.height - asset.height * scale) / 2, asset.width * scale, asset.height * scale);
    ctx.restore(); return;
  }
  const bounds = pieces.reduce((box, piece) => ({
    minX: Math.min(box.minX, piece.x - piece.width / 2), minY: Math.min(box.minY, piece.y - piece.height / 2),
    maxX: Math.max(box.maxX, piece.x + piece.width / 2), maxY: Math.max(box.maxY, piece.y + piece.height / 2)
  }), { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity });
  const fit = Math.min((rect.width - 34) / (bounds.maxX - bounds.minX || 1), (rect.height - 34) / (bounds.maxY - bounds.minY || 1));
  const originX = (rect.width - (bounds.maxX - bounds.minX) * fit) / 2 - bounds.minX * fit;
  const originY = (rect.height - (bounds.maxY - bounds.minY) * fit) / 2 - bounds.minY * fit;
  for (const piece of pieces) {
    const { cell } = piece, scale = layout.pieceScale * fit, w = cell.canvas.width * scale, h = cell.canvas.height * scale;
    const x = originX + piece.x * fit - w / 2, y = originY + piece.y * fit - h / 2;
    drawKintsugiPiece(ctx, cell, x, y, w, h, Boolean(entry.hasGaps));
  }
}
function drawKintsugiPiece(ctx, cell, x, y, width, height, glowing) {
  ctx.save();
  ctx.shadowColor = glowing ? "#4e310c" : "#43351f66"; ctx.shadowBlur = glowing ? 5 : 2;
  ctx.drawImage(cell.canvas, x, y, width, height);
  if (glowing && cell.glowCanvas) {
    ctx.globalAlpha = .95; ctx.shadowColor = "#a86c0d"; ctx.shadowBlur = 13;
    ctx.drawImage(cell.glowCanvas, x, y, width, height);
    ctx.globalAlpha = 1; ctx.shadowColor = "#ffd84c"; ctx.shadowBlur = 7;
  } else ctx.shadowColor = "#9d7738";
  ctx.drawImage(cell.seamCanvas, x, y, width, height);
  ctx.restore();
}

function showJourney() {
  const entries = [...app.store.history].sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
  const host = byId("journeyEntries"); host.replaceChildren();
  const role = ROLE_DATA[app.direction] || ROLE_DATA.A0;
  byId("journeyPet").replaceChildren(createPetDoll(app.store.activePet || "tiger", { className: "journey-pet-doll" }));
  byId("journeyRole").textContent = `${role.adjective}的${role.name}・${PETS[app.store.activePet || "tiger"].name}同行`;
  void loadCosmeticAssets().then(() => byId("journeyPet").replaceChildren(createPetDoll(app.store.activePet || "tiger", { className: "journey-pet-doll" })));
  drawJourneyCharts(entries);
  if (!entries.length) {
    const note = document.createElement("p"); note.className = "hall-whisper"; note.textContent = "完成第一件作品後，這裡會展出你的修復旅程。"; host.append(note);
  }
  for (const entry of entries) {
    const artifact = GAME_DATA.artifacts.find(item => item.id === entry.artifactId);
    const article = document.createElement("article"); article.className = "journey-entry";
    const thumbnail = document.createElement("button"); thumbnail.className = `journey-thumb-button${entry.hasGaps ? " has-gaps" : ""}`; thumbnail.type = "button"; thumbnail.setAttribute("aria-label", `查看${artifact?.name || "作品"}成果卡`);
    const canvas = document.createElement("canvas"); thumbnail.append(canvas);
    const title = document.createElement("h2"); title.textContent = artifact?.name || "典藏修復";
    const seal = document.createElement("span"); seal.className = `journey-stamp${entry.foilEarned === 15 ? " calm" : " craft"}`; seal.textContent = `${entry.seal || (entry.foilEarned === 15 ? "從容落子" : "執著雕琢")} · ${entry.foilEarned || 10}箔`;
    thumbnail.addEventListener("click", () => { app.pendingResult = entry; renderResult(entry); showScreen("result"); });
    article.append(thumbnail, title, seal); host.append(article);
    if (artifact) { if (app.assetCache.has(artifact.id)) drawHistoryThumbnail(canvas, artifact, entry); else void loadArtifactImage(artifact).then(() => drawHistoryThumbnail(canvas, artifact, entry)); }
  }
  const count = app.store.completed.length;
  const endingCode = count >= GAME_DATA.artifacts.length ? "C3" : count >= 3 ? "C2" : "C1";
  byId("journeyEnding").textContent = GAME_DATA.nodes.C[endingCode]; showScreen("journey");
}
function drawHistoryThumbnail(canvas, artifact, entry) {
  const rect = canvas.getBoundingClientRect(); if (!rect.width || !rect.height) { requestAnimationFrame(() => drawHistoryThumbnail(canvas, artifact, entry)); return; }
  const dpr = Math.min(2, devicePixelRatio || 1); canvas.width = rect.width * dpr; canvas.height = rect.height * dpr;
  const ctx = canvas.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.fillStyle = "#a99a7d"; ctx.fillRect(0, 0, rect.width, rect.height);
  const asset = app.assetCache.get(artifact.id), layout = entry.layout || { pieceScale: 1, placements: [] };
  const pieces = (layout.placements || []).map(p => {
    const cell = asset.cells[p.index]; if (!cell) return null;
    return { cell, x: p.x, y: p.y, width: cell.canvas.width * layout.pieceScale, height: cell.canvas.height * layout.pieceScale };
  }).filter(Boolean);
  if (!pieces.length) { const s = Math.min(rect.width / asset.width, rect.height / asset.height) * .8; ctx.drawImage(asset.canvas, (rect.width - asset.width * s) / 2, (rect.height - asset.height * s) / 2, asset.width * s, asset.height * s); return; }
  const bounds = pieces.reduce((box, p) => ({ minX: Math.min(box.minX, p.x - p.width / 2), minY: Math.min(box.minY, p.y - p.height / 2), maxX: Math.max(box.maxX, p.x + p.width / 2), maxY: Math.max(box.maxY, p.y + p.height / 2) }), { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity });
  const fit = Math.min((rect.width - 20) / Math.max(1, bounds.maxX - bounds.minX), (rect.height - 20) / Math.max(1, bounds.maxY - bounds.minY));
  const originX = (rect.width - (bounds.maxX - bounds.minX) * fit) / 2 - bounds.minX * fit, originY = (rect.height - (bounds.maxY - bounds.minY) * fit) / 2 - bounds.minY * fit;
  pieces.forEach(p => { const w = p.width * fit, h = p.height * fit, x = originX + p.x * fit - w / 2, y = originY + p.y * fit - h / 2; drawKintsugiPiece(ctx, p.cell, x, y, w, h, Boolean(entry.hasGaps)); });
}
function drawJourneyCharts(entries) {
  const NS = "http://www.w3.org/2000/svg", line = byId("journeyLineChart"), donut = byId("journeyDonutChart");
  line.replaceChildren(); donut.replaceChildren();
  const ordered = entries.slice(-8), max = Math.max(1, ...ordered.map(entry => entry.adjustmentSeconds || 0));
  [0, 1, 2].forEach(i => { const y = 24 + i * 46, grid = document.createElementNS(NS, "line"); grid.setAttribute("x1", "28"); grid.setAttribute("x2", "348"); grid.setAttribute("y1", y); grid.setAttribute("y2", y); grid.setAttribute("stroke", "#c4b58e55"); line.append(grid); });
  const points = ordered.map((entry, i) => ({ x: ordered.length < 2 ? 180 : 30 + i * 300 / (ordered.length - 1), y: 116 - (entry.adjustmentSeconds || 0) / max * 85, entry }));
  if (points.length) { const curve = document.createElementNS(NS, "polyline"); curve.setAttribute("points", points.map(p => `${p.x},${p.y}`).join(" ")); curve.setAttribute("fill", "none"); curve.setAttribute("stroke", "#d6b55f"); curve.setAttribute("stroke-width", "3"); curve.setAttribute("stroke-linecap", "round"); curve.setAttribute("stroke-linejoin", "round"); curve.style.filter = "drop-shadow(0 0 4px #eacb73)"; line.append(curve); }
  points.forEach((point, i) => {
    const artifact = GAME_DATA.artifacts.find(item => item.id === point.entry.artifactId);
    const dot = document.createElementNS(NS, "circle"); dot.setAttribute("cx", point.x); dot.setAttribute("cy", point.y); dot.setAttribute("r", "4"); dot.setAttribute("fill", "#f1d98c");
    const title = document.createElementNS(NS, "title"); title.textContent = `${artifact?.name || `第${i + 1}件`}：${Math.round(point.entry.adjustmentSeconds || 0)} 秒`; dot.append(title); line.append(dot);
    const value = document.createElementNS(NS, "text"); value.setAttribute("x", point.x); value.setAttribute("y", Math.max(15, point.y - 9)); value.setAttribute("text-anchor", "middle"); value.setAttribute("class", "chart-value-label"); value.textContent = `${Math.round(point.entry.adjustmentSeconds || 0)}s`; line.append(value);
    const label = document.createElementNS(NS, "text"); label.setAttribute("x", point.x); label.setAttribute("y", "142"); label.setAttribute("text-anchor", "middle"); label.setAttribute("class", "chart-item-label");
    label.textContent = (artifact?.name || `${i + 1}`).replace(/^.{0,5}\s/, "").slice(0, 4); line.append(label);
  });
  const total = entries.length, calm = entries.filter(entry => entry.foilEarned === 15).length, other = total - calm, circumference = 2 * Math.PI * 58;
  const track = document.createElementNS(NS, "circle"); track.setAttribute("cx", "90"); track.setAttribute("cy", "90"); track.setAttribute("r", "58"); track.setAttribute("fill", "none"); track.setAttribute("stroke", total ? "#637967" : "#c9b998"); track.setAttribute("stroke-width", "18"); donut.append(track);
  if (total) { const arc = document.createElementNS(NS, "circle"); arc.setAttribute("cx", "90"); arc.setAttribute("cy", "90"); arc.setAttribute("r", "58"); arc.setAttribute("fill", "none"); arc.setAttribute("stroke", "#d7ad57"); arc.setAttribute("stroke-width", "18"); arc.setAttribute("stroke-dasharray", `${circumference * calm / total} ${circumference}`); arc.setAttribute("transform", "rotate(-90 90 90)"); donut.append(arc); }
  const label = document.createElementNS(NS, "text"); label.setAttribute("x", "90"); label.setAttribute("y", "86"); label.setAttribute("text-anchor", "middle"); label.setAttribute("class", "donut-count"); label.textContent = `共 ${total} 件`; donut.append(label);
  const subtitle = document.createElementNS(NS, "text"); subtitle.setAttribute("x", "90"); subtitle.setAttribute("y", "108"); subtitle.setAttribute("text-anchor", "middle"); subtitle.setAttribute("class", "donut-subtitle"); subtitle.textContent = "藏品"; donut.append(subtitle);
  const legend = byId("journeyDonutLegend"); legend.replaceChildren();
  [["gold", `鎏金：從容落子 ${calm} 件`], ["celadon", `青瓷綠：執著雕琢 ${other} 件`]].forEach(([color, text]) => {
    const row = document.createElement("span"), swatch = document.createElement("i"); row.className = "donut-legend-row"; swatch.className = `donut-swatch ${color}`; row.append(swatch, document.createTextNode(text)); legend.append(row);
  });
}
function useOptionalKenneyAssets() {
  const frame = new Image();
  frame.onload = () => document.documentElement.style.setProperty("--ornate-frame", 'url("./assets/kenney/borders/border-ornate.png")');
  frame.src = "./assets/kenney/borders/border-ornate.png";
  const panel = new Image();
  panel.onload = () => {
    document.documentElement.style.setProperty("--kenney-ui-panel", 'url("./assets/kenney/ui/panel.png")');
    document.documentElement.classList.add("has-kenney-ui");
  };
  panel.src = "./assets/kenney/ui/panel.png";
}

function bindEvents() {
  byId("startButton").addEventListener("click", () => { if (!sound.started) playSfx("door"); startAudioSession(); beginJourney(); });
  byId("skipPretestButton").addEventListener("click", () => { if (!sound.started) playSfx("door"); startAudioSession(); finishPretest(true); });
  byId("soundToggle").addEventListener("click", toggleSound);
  byId("pretestBackButton").addEventListener("click", () => showScreen("home"));
  byId("pretestSkipButton").addEventListener("click", () => finishPretest(true));
  byId("enterHallButton").addEventListener("click", () => finishPretest(false));
  byId("continueToHallButton").addEventListener("click", openInitialPetChoice);
  byId("guideButton").addEventListener("click", () => openModal(byId("guideModal")));
  byId("tutorialAgainButton").addEventListener("click", () => openModal(byId("tutorialModal")));
  byId("gachaGuideButton").addEventListener("click", () => showMessage("造辦處分級機率：御珍 SSR 5%／巧工 SR 20%／雅玩 S 35%／尚用 A 40%。\n隨緣開匣 10 箔：常駐全池隨機，重複退還 5 箔。\n御製欽點 20 箔：指定單一部位，必出未擁有珍品；該部位集齊後不可再抽。\n特展尋珍 15 箔：聖誕與新春限定配件不重複抽取。\n所有飾品皆由雙靈獸共用。", "多寶格賞玩說明"));
  byId("repeatPretestButton").addEventListener("click", () => { byId("guideModal").close(); app.direction = "A0"; buildPretest(); updatePretestButton(); beginJourney(); });
  byId("resetProgressButton").addEventListener("click", () => {
    app.store = loadStore(); app.direction = "A0"; app.activeGallery = "jade"; app.wardrobePet = null; app.pendingResult = null; app.current = null; app.game = null; app.tutorialSeen = false;
    buildPretest(); updatePretestButton(); byId("guideModal").close(); showScreen("home");
  });
  byId("backToHallButton").addEventListener("click", () => { showScreen("hall"); renderHall(); });
  byId("referenceButton").addEventListener("click", () => { app.reference = !app.reference; byId("referenceButton").setAttribute("aria-pressed", String(app.reference)); drawWorkbench(); });
  byId("readyContinueButton").addEventListener("click", () => hideReadyPrompt(true));
  byId("readyCollectButton").addEventListener("click", () => { hideReadyPrompt(); finishWorkbench(); });
  byId("reshuffleButton").addEventListener("click", () => {
    if (!app.game) return;
    hideReadyPrompt();
    app.game.cells.forEach(cell => { cell.placed = false; cell.hasBeenPlaced = false; cell.grabs = 0; cell.repositions = 0; cell.dragSeconds = 0; cell.x = null; cell.y = null; });
    app.game.readySeen = false; app.game.readyAt = 0; app.game.startedAt = Date.now(); app.game.postReadyAdjustments = 0; app.game.removedAfterReady = 0; app.game.triggerT2 = false; app.game.triggerT3 = false; app.game.triggerT4 = false; app.game.moved = 0; app.game.finishing = false;
    byId("petNudge").hidden = true;
    app.reference = false; byId("referenceButton").setAttribute("aria-pressed", "false"); byId("repairStatus").textContent = "修復進行中"; byId("repairStatus").classList.remove("ready");
    setCompanionLine(GAME_DATA.nodes.T.T1); drawWorkbench(); updateFinishAvailability();
  });
  byId("finishButton").addEventListener("click", finishWorkbench);
  byId("resultHallButton").addEventListener("click", () => { showScreen("hall"); renderHall(); });
  byId("nextArtifactButton").addEventListener("click", () => {
    const resultArtifactId = app.pendingResult?.artifactId || app.current?.id;
    const currentIndex = GAME_DATA.artifacts.findIndex(item => item.id === resultArtifactId);
    const next = GAME_DATA.artifacts.slice(currentIndex + 1).find(item => !app.store.completed.includes(item.id)) || GAME_DATA.artifacts[(currentIndex + 1) % GAME_DATA.artifacts.length];
    enterWorkbench(next);
  });
  byId("journeyButton").addEventListener("click", showJourney);
  byId("journeyHallButton").addEventListener("click", () => { showScreen("hall"); renderHall(); });
  byId("activeSpiritBadge").addEventListener("click", openSpiritPavilion);
  byId("spiritButton").addEventListener("click", openSpiritPavilion);
  byId("gachaButton").addEventListener("click", openGacha);
  byId("wardrobeButton").addEventListener("click", openWardrobe);
  document.querySelectorAll(".gallery-tab").forEach(button => button.addEventListener("click", () => {
    if (button.dataset.gallery === app.activeGallery) return;
    playSfx("paper"); app.activeGallery = button.dataset.gallery; renderHall();
  }));
  const canvas = byId("repairCanvas");
  canvas.addEventListener("pointerdown", pointerDown); canvas.addEventListener("pointermove", pointerMove);
  canvas.addEventListener("pointerup", pointerUp); canvas.addEventListener("pointercancel", pointerCancel); canvas.addEventListener("lostpointercapture", pointerCancel);
  const observer = new ResizeObserver(() => {
    if (app.screen === "workbench") resizeRepairCanvas();
    if (app.screen === "hall") document.querySelectorAll(".collection-art canvas").forEach(canvas => {
      const artifact = GAME_DATA.artifacts.find(item => item.id === canvas.dataset.artifact); if (artifact) drawCollectionPreview(canvas, artifact);
    });
    if (app.screen === "result" && app.pendingResult) drawResultArtwork(GAME_DATA.artifacts.find(item => item.id === app.pendingResult.artifactId), app.pendingResult);
  });
  observer.observe(byId("canvasWrap")); observer.observe(byId("resultCanvas"));
  window.addEventListener("resize", () => { if (app.screen === "workbench") resizeRepairCanvas(); });
}

function bootstrap() {
  initAudio(); makeDialogButtonsWork(); initWardrobeControls(); initGachaReveal(); updateFoilBalance(); buildPretest(); bindEvents(); useOptionalKenneyAssets();
}

bootstrap();
