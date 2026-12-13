/*
 * 故宮不完美修復師 — 玉器修復室
 * Excel reference ranges embedded below: 2_節點對話矩陣_ABC and
 * 3_文物關卡與知識庫. All app state is local to this browser.
 */
"use strict";

const GAME_DATA = {
  nodes: {
    A: {
      A1: "你習慣先看清全局再排定先後；這次你把分散的片段收攏成安穩的整體，在完成度與從容之間找到了自己的步調。",
      A2: "你對細節有著敏銳的觀察力；這次你在細微的紋理之間細心對照，同時也接納了金線與痕跡成為畫面的一部分。",
      A3: "你希望把事情照顧得妥當周全；這次你穩妥地接住了選定的裂縫，讓原本擔心留白的地方，轉化成了溫潤的金色印記。",
      A4: "你懂得依照當下的狀態調整節奏；這次你順著當下的手感自由拼合，沒有被固定的標準綁住，組出了屬於此刻的樣貌。",
      A0: "你按著自己的節奏完成了這次修復，讓溫潤的玉色與象徵性的金線交織出獨特的模樣。"
    },
    B: {
      B0: "你先停在拼合開始前，留下這件玉器此刻的樣子；這也是一次可以自在停留的呈獻。",
      B1: "你在畫面顯示「已可呈現」後便從容停手，留下這份剛剛好的作品，沒有為難自己非要填滿每一處。",
      B2: "在畫面顯示「已可呈現」後，你又細心多調整了幾處細節才安心收尾，讓作品多了一分踏實感。",
      B3: "你耐心地把每一塊碎片都送回了原本的位置，讓一道道金繼修補線完整串起這件古玉的輪廓。",
      B4: "你選定了幾道最在意的裂痕補上金色紋路，同時也大方保留了其餘未拼合的痕跡，讓留白成為作品的一部分。"
    },
    C: {
      C1: "這趟修復旅程剛開啟了溫柔的序章。哪怕只是一兩件器物的停留，你已經為自己留出了一段不被催促的時光；想繼續探索時，展廳隨時為你敞開。",
      C2: "你已經依照自己的步調走過了這幾件藏品的修復時光。不必急著把所有展櫃一次填滿，此刻停在這裡，就已經是一段完整而足夠的旅程。",
      C3: "你已將展廳裡的每一件藏品都溫柔地接住並留下金繼印記。回看這一路的選擇，無論是果斷停手還是細心打磨，每一道金線都是你與自己對話的證明。"
    },
    T: {
      T1: "需要的話，可以先看操作說明；開始後也能再打開。",
      T2: "你選了這一段裂痕補上金色紋路；其他痕跡也可以保留。",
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
      note: "遊戲中的金繼修補線為象徵性視覺設計，不代表該文物之歷史修復方式。"
    },
    {
      id: "jade_02", period: "清代 · 瑪瑙", name: "清 肉形石", image: "玉器-肉形石.jpg", slices: 5,
      poem: "溫潤的瑪瑙層次分明，在光影下透出令人會心一笑的暖意。大自然原本的紋理，經過巧思轉化成了獨一無二的風景。願這份從容與趣味，陪你輕鬆看待眼前的每一道痕跡。",
      fact: "這塊天然瑪瑙並非真的肉，卻有著肥瘦相間的層次！清代工匠發揮巧思，在頂部鑽出細小毛孔並染上醬色，將堅硬石材變身成剛起鍋、色香味俱全的東坡肉，令人垂涎欲滴。",
      note: "遊戲中的金繼修補線為象徵性視覺設計，不代表該文物之歷史修復方式。"
    },
    {
      id: "jade_03", period: "紅山文化晚期", name: "紅山文化晚期 玉豬龍", image: "玉器-玉豬龍.jpg", slices: 6,
      poem: "圓潤厚實的環狀玉身，帶著古樸又憨厚的神情。歷經數千年歲月，溫和的玉光依然靜靜流轉。願這份純粹而安定的力量，陪你帶著自己的節奏往前。",
      fact: "距今五千多年的史前超萌玉雕！圓滾滾的環狀造型長出招風耳、皺鼻頭與拱起的嘴巴，宛如動物胚胎般充滿生命元氣，既有豬的可愛又帶龍的神秘，是新石器時代紅山文化的代表。",
      note: "遊戲中的金繼修補線為象徵性視覺設計，不代表該文物之歷史修復方式。"
    },
    {
      id: "jade_04", period: "明代 · 玉器", name: "明 玉鰲魚花插", image: "玉器-玉鰲魚花插.jpg", slices: 6,
      poem: "灰白與褐彩在玉石上自然交融，雕出昂首躍動的生動姿態。遊戲中的金色線條，為古雅的玉色添上一抹暖光。願這份向上舒展的朝氣，陪你自在前行。",
      fact: "「魚躍龍門」變成龍頭魚身的鰲魚啦！工匠巧妙運用玉石天然的灰褐與乳白色澤，雕出浪花中昂首向上的鰲魚與小龍，張開的大口正好用來插花，寓意「獨占鰲頭」、科舉高中！",
      note: "遊戲中的金繼修補線為象徵性視覺設計，不代表該文物之歷史修復方式。"
    },
    {
      id: "jade_05", period: "西漢晚期至東漢", name: "西漢晚期至東漢 玉辟邪", image: "玉器-玉辟邪.jpg", slices: 7,
      poem: "昂首闊步的瑞獸線條流暢，背上的雙翼帶著沉穩的氣度。金色紋路在玉色間微微閃亮，襯托出跨越千年的從容。願這份安定的守護，陪你把注意力放回當下。",
      fact: "結合獅子的威猛、神龍的祥瑞，背上還長出一對翅膀，是古代神話中能驅除邪祟的瑞獸！工匠以圓潤線條雕出昂首闊步的姿態，胸前刻有乾隆皇帝御製詩，歷經千年依舊霸氣十足。",
      note: "遊戲中的金繼修補線為象徵性視覺設計，不代表該文物之歷史修復方式。"
    },
    {
      id: "jade_06", period: "良渚文化晚期", name: "良渚文化晚期 玉琮", image: "玉器-玉琮.jpg", slices: 8,
      poem: "外方內圓的柱身沉靜佇立，細密的神祖面紋在光線下清晰展開。象徵性的金線沿著輪廓延伸，為古玉增添一分柔和暖意。願這份端正而平靜的秩序，陪你安心走好每一步。",
      fact: "外方內圓的柱狀玉器，象徵古人「天圓地方」的宇宙觀。這件近半公尺高的玉琮上雕琢了十七節、共六十八個神祖小眼面紋，上端還刻有神秘神鳥符號，是溝通天地的神聖禮器。",
      note: "遊戲中的金繼修補線為象徵性視覺設計，不代表該文物之歷史修復方式。"
    }
  ]
};

const STORAGE_KEY = "palaceRestorerJadeV1";
const assetPromises = new Map();
const DIRECTIONS = { overall: "A1", detail: "A2", complete: "A3", adapt: "A4" };
const DIRECTION_NAMES = { A1: "整體安排", A2: "細節回看", A3: "照顧周全", A4: "依狀態調整", A0: "依自己的步調" };
const byId = id => document.getElementById(id);
const screens = [...document.querySelectorAll(".screen")];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const app = {
  screen: "home", direction: "A0", current: null, assetCache: new Map(),
  game: null, reference: true, pointer: null, canvasSize: { width: 0, height: 0 },
  store: loadStore(), tutorialSeen: false, pendingResult: null
};

function loadStore() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return {
      version: 1,
      completed: Array.isArray(saved.completed) ? saved.completed.filter(id => GAME_DATA.artifacts.some(item => item.id === id)) : [],
      history: Array.isArray(saved.history) ? saved.history.filter(row => row && GAME_DATA.artifacts.some(item => item.id === row.artifactId)).slice(-100) : []
    };
  } catch (_) { return { version: 1, completed: [], history: [] }; }
}
function saveStore() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(app.store)); }
  catch (_) { showMessage("這次的修復作品已完成，但瀏覽器無法儲存更多紀錄。你仍可繼續使用工作台。", "儲存空間提醒"); }
}
function showScreen(name) {
  app.screen = name;
  for (const screen of screens) {
    const active = screen.id === `${name}Screen`;
    screen.hidden = !active;
    screen.classList.toggle("active", active);
  }
  window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "auto" : "smooth" });
}
function showMessage(content, title = "小炭的信") {
  const body = byId("messageBody");
  body.replaceChildren();
  for (const line of String(content).split("\n")) {
    const p = document.createElement("p"); p.textContent = line; body.append(p);
  }
  byId("messageTitle").textContent = title;
  const dialog = byId("messageModal"); if (!dialog.open) dialog.showModal();
}
function makeDialogButtonsWork() {
  document.querySelectorAll("[data-close]").forEach(button => button.addEventListener("click", () => byId(button.dataset.close).close()));
  document.querySelectorAll("dialog").forEach(dialog => dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  }));
}

function buildPretest() {
  const form = byId("pretestForm");
  form.replaceChildren();
  GAME_DATA.pretest.forEach((question, qi) => {
    const field = document.createElement("fieldset");
    field.className = "question-card";
    const legend = document.createElement("legend");
    legend.className = "question-legend";
    legend.textContent = `第 ${qi + 1} 題`;
    const heading = document.createElement("h2"); heading.textContent = question.text;
    const options = document.createElement("div"); options.className = "choice-list";
    question.options.forEach(([text, direction], oi) => {
      const label = document.createElement("label"); label.className = "choice-option";
      const radio = document.createElement("input"); radio.type = "radio"; radio.name = `q${qi}`; radio.value = direction;
      radio.addEventListener("change", updatePretestButton);
      const letter = document.createElement("span"); letter.className = "choice-letter"; letter.textContent = `${String.fromCharCode(65 + oi)}.`;
      const answer = document.createElement("span"); answer.textContent = text;
      label.append(radio, letter, answer); options.append(label);
    });
    field.append(legend, heading, options); form.append(field);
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
  showScreen("hall"); renderHall();
  if (!skipped) showMessage(`前測結果：${DIRECTION_NAMES[app.direction]}。\n\n${GAME_DATA.nodes.A[app.direction]}\n\n六件玉器都在同一座典藏大廳，請依照今天想停留的方向挑選。`, "入殿小箋");
}

function renderHall() {
  const grid = byId("collectionGrid"); grid.replaceChildren();
  for (const artifact of GAME_DATA.artifacts) {
    const complete = app.store.completed.includes(artifact.id);
    const article = document.createElement("article"); article.className = `collection-card${complete ? " completed" : ""}`;
    const art = document.createElement("div"); art.className = "collection-art";
    const preview = document.createElement("canvas"); preview.setAttribute("aria-hidden", "true"); preview.dataset.artifact = artifact.id; art.append(preview);
    const copy = document.createElement("div"); copy.className = "collection-copy";
    const eyebrow = document.createElement("p"); eyebrow.className = "eyebrow"; eyebrow.textContent = artifact.period;
    const title = document.createElement("h2"); title.textContent = artifact.name;
    const description = document.createElement("p"); description.textContent = `${artifact.slices} 片玉石，等你慢慢拼合。`;
    if (complete) { const seal = document.createElement("span"); seal.className = "collect-label"; seal.textContent = "已入藏"; copy.append(seal); }
    const button = document.createElement("button"); button.type = "button"; button.textContent = complete ? "再次修復" : "進入修復室";
    button.addEventListener("click", () => enterWorkbench(artifact));
    copy.append(eyebrow, title, description, button); article.append(art, copy); grid.append(article);
    drawCollectionPreview(preview, artifact);
  }
  byId("journeyButton").hidden = app.store.completed.length === 0;
  byId("hallWhisper").textContent = app.direction === "A0" ? "小炭在偏殿等你。" : `小炭已為你留好一張字條：${DIRECTION_NAMES[app.direction]}。`;
}

function drawCollectionPreview(canvas, artifact) {
  const asset = app.assetCache.get(artifact.id);
  if (!asset) { canvas.dataset.pending = "true"; return; }
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) { requestAnimationFrame(() => drawCollectionPreview(canvas, artifact)); return; }
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(rect.width * dpr); canvas.height = Math.round(rect.height * dpr);
  const ctx = canvas.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, rect.width, rect.height);
  const scale = Math.min(rect.width * .78 / asset.canvas.width, rect.height * .88 / asset.canvas.height);
  const w = asset.canvas.width * scale, h = asset.canvas.height * scale;
  ctx.drawImage(asset.canvas, (rect.width - w) / 2, rect.height - h - 5, w, h);
}

function loadArtifactImage(artifact) {
  if (app.assetCache.has(artifact.id)) return Promise.resolve(app.assetCache.get(artifact.id));
  if (assetPromises.has(artifact.id)) return assetPromises.get(artifact.id);
  const loading = new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      try {
        const processed = removeExternalWhite(image);
        const item = { image, ...processed };
        item.cells = makeVoronoiCells(item.canvas, artifact.slices);
        app.assetCache.set(artifact.id, item);
        resolve(item);
      } catch (error) { reject(error); }
    };
    image.onerror = () => reject(new Error(`找不到圖片：${artifact.image}`));
    image.src = `./assets/${encodeURIComponent(artifact.image)}`;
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
  const cells = points.map((seed, index) => {
    let polygon = [{ x: 0, y: 0 }, { x: width, y: 0 }, { x: width, y: height }, { x: 0, y: height }];
    for (let j = 0; j < points.length; j++) if (j !== index) polygon = clipToBisector(polygon, seed, points[j]);
    const xs = polygon.map(point => point.x), ys = polygon.map(point => point.y);
    const bounds = { x: Math.max(0, Math.floor(Math.min(...xs))), y: Math.max(0, Math.floor(Math.min(...ys))),
      right: Math.min(width, Math.ceil(Math.max(...xs))), bottom: Math.min(height, Math.ceil(Math.max(...ys))) };
    const pieceCanvas = document.createElement("canvas"); pieceCanvas.width = Math.max(1, bounds.right - bounds.x); pieceCanvas.height = Math.max(1, bounds.bottom - bounds.y);
    const context = pieceCanvas.getContext("2d"); context.save(); context.beginPath();
    polygon.forEach((point, k) => k ? context.lineTo(point.x - bounds.x, point.y - bounds.y) : context.moveTo(point.x - bounds.x, point.y - bounds.y));
    context.closePath(); context.clip(); context.drawImage(imageCanvas, -bounds.x, -bounds.y); context.restore();
    return { index, seed, polygon, bounds, canvas: pieceCanvas, placed: false, traySlot: null };
  });
  return cells;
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
  app.current = artifact; app.reference = true; app.pointer = null;
  showScreen("workbench");
  byId("artifactTitle").textContent = artifact.name;
  byId("artifactPeriod").textContent = `${artifact.period} · 修復工作台`;
  byId("repairStatus").textContent = "修復進行中"; byId("repairStatus").classList.remove("ready");
  byId("referenceButton").setAttribute("aria-pressed", "true");
  byId("companionLine").textContent = GAME_DATA.nodes.T.T1;
  try {
    await loadArtifactImage(artifact);
    app.game = { cells: app.assetCache.get(artifact.id).cells, readySeen: false, postReadyAdjustments: 0, removedAfterReady: 0, triggerT2: false, triggerT3: false, triggerT4: false, moved: 0 };
    resizeRepairCanvas();
    if (!app.tutorialSeen) { byId("tutorialModal").showModal(); app.tutorialSeen = true; }
  } catch (error) {
    app.game = null;
    showMessage(`${error.message}\n\n請確認 index.html 旁的 assets 資料夾保留了六張玉器 JPG 圖片，再重新進入修復室。`, "圖片載入提醒");
  }
}

function resizeRepairCanvas() {
  const canvas = byId("repairCanvas"), rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const dpr = Math.min(2.5, window.devicePixelRatio || 1);
  canvas.width = Math.round(rect.width * dpr); canvas.height = Math.round(rect.height * dpr);
  app.canvasSize = { width: rect.width, height: rect.height, dpr };
  const asset = app.current && app.assetCache.get(app.current.id);
  if (asset && app.game) {
    const W = rect.width, H = rect.height, scale = Math.min(W * .66 / asset.width, H * .64 / asset.height);
    const w = asset.width * scale, h = asset.height * scale;
    app.game.target = { x: (W - w) / 2, y: Math.max(9, H * .025), w, h, scale };
    arrangeTray(app.game.cells, W, H);
  }
  drawWorkbench();
}
function arrangeTray(cells, W, H) {
  if (!cells) return;
  const count = cells.length, cols = count <= 5 ? count : 4, rows = Math.ceil(count / cols);
  const top = H * .69, bottom = H - 5, bandH = (bottom - top) / rows;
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
  const asset = app.assetCache.get(app.current.id), target = app.game.target;
  if (!asset || !target) return;
  ctx.save(); ctx.strokeStyle = "#c6a15b40"; ctx.lineWidth = 1; ctx.setLineDash([3, 6]); ctx.strokeRect(10, 10, W - 20, H * .655 - 10); ctx.restore();
  ctx.save(); ctx.fillStyle = "#f2e9d755"; ctx.font = "11px 'Noto Serif TC', serif"; ctx.textAlign = "center"; ctx.fillText("宣紙托盤", W / 2, H * .69 - 7); ctx.restore();
  ctx.save(); ctx.fillStyle = "#f4efe609"; ctx.fillRect(0, H * .69, W, H * .31); ctx.strokeStyle = "#c5a05966"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, H * .69); ctx.lineTo(W, H * .69); ctx.stroke(); ctx.restore();
  if (app.reference) {
    ctx.save(); ctx.globalAlpha = .19; ctx.drawImage(asset.canvas, target.x, target.y, target.w, target.h);
    ctx.strokeStyle = "#e8ddb5"; ctx.setLineDash([4, 4]); ctx.lineWidth = 1; ctx.strokeRect(target.x - 2, target.y - 2, target.w + 4, target.h + 4); ctx.restore();
  }
  const draggingCell = app.pointer?.cell || null;
  app.game.cells.forEach(cell => { if (cell.placed && cell !== draggingCell) drawCellOnBoard(ctx, cell, target, false); });
  if (draggingCell) drawDraggingCell(ctx, draggingCell, target);
  const cells = app.game.cells;
  cells.forEach(cell => {
    if (cell.placed && cell !== draggingCell) return;
    if (cell === draggingCell) return;
    drawTrayPiece(ctx, cell, asset);
  });
  if (draggingCell && app.pointer) drawDraggedPiece(ctx, draggingCell, app.pointer.x, app.pointer.y);
}
function drawCellOnBoard(ctx, cell, target, dragging) {
  const dx = target.x + cell.bounds.x * target.scale, dy = target.y + cell.bounds.y * target.scale;
  const dw = cell.canvas.width * target.scale, dh = cell.canvas.height * target.scale;
  ctx.save(); ctx.drawImage(cell.canvas, dx, dy, dw, dh);
  ctx.beginPath();
  cell.polygon.forEach((point, index) => index ? ctx.lineTo(target.x + point.x * target.scale, target.y + point.y * target.scale) : ctx.moveTo(target.x + point.x * target.scale, target.y + point.y * target.scale));
  ctx.closePath(); ctx.strokeStyle = "#E5C170"; ctx.lineWidth = dragging ? 1.5 : 2.2; ctx.shadowColor = "#e6b84e"; ctx.shadowBlur = dragging ? 0 : 6; ctx.stroke(); ctx.restore();
  cell.screenRect = { x: dx, y: dy, w: dw, h: dh };
}
function drawDraggingCell(ctx, cell, target) {
  if (cell.placed) { drawCellOnBoard(ctx, cell, target, true); return; }
  const seedX = target.x + cell.seed.x * target.scale, seedY = target.y + cell.seed.y * target.scale;
  if (Math.hypot(app.pointer.x - seedX, app.pointer.y - seedY) < 44) {
    ctx.save(); ctx.beginPath(); ctx.arc(seedX, seedY, 16, 0, Math.PI * 2); ctx.strokeStyle = "#e5c170cc"; ctx.setLineDash([3, 3]); ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
  }
}
function drawTrayPiece(ctx, cell, asset) {
  const slot = cell.traySlot; if (!slot) return;
  ctx.save(); ctx.fillStyle = "#f4efe60b"; ctx.fillRect(slot.x, slot.y, slot.w, slot.h);
  ctx.strokeStyle = "#e1c78545"; ctx.setLineDash([2, 4]); ctx.lineWidth = 1; ctx.strokeRect(slot.x + 1, slot.y + 1, slot.w - 2, slot.h - 2);
  const maxW = slot.w * .75, maxH = slot.h * .71, scale = Math.min(maxW / cell.canvas.width, maxH / cell.canvas.height);
  const w = cell.canvas.width * scale, h = cell.canvas.height * scale, x = slot.x + (slot.w - w) / 2, y = slot.y + (slot.h - h) / 2;
  ctx.shadowColor = "#080e0a99"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; ctx.drawImage(cell.canvas, x, y, w, h); ctx.restore();
  cell.trayRect = { x: slot.x, y: slot.y, w: slot.w, h: slot.h, pieceX: x, pieceY: y, pieceW: w, pieceH: h };
}
function drawDraggedPiece(ctx, cell, x, y) {
  const max = Math.min(app.canvasSize.width * .28, 110), scale = Math.min(max / cell.canvas.width, 76 / cell.canvas.height);
  const w = cell.canvas.width * scale, h = cell.canvas.height * scale;
  ctx.save(); ctx.shadowColor = "#080e0a99"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 5; ctx.drawImage(cell.canvas, x - w / 2, y - h / 2, w, h); ctx.restore();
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
  event.preventDefault(); canvas.setPointerCapture(event.pointerId);
  app.pointer = { id: event.pointerId, cell, x, y, wasPlaced: cell.placed, startX: x, startY: y };
  if (cell.placed) cell.placed = false;
  drawWorkbench();
}
function pointerMove(event) {
  if (!app.pointer || app.pointer.id !== event.pointerId) return;
  event.preventDefault(); const rect = byId("repairCanvas").getBoundingClientRect();
  app.pointer.x = event.clientX - rect.left; app.pointer.y = event.clientY - rect.top; drawWorkbench();
}
function pointerUp(event) {
  if (!app.pointer || app.pointer.id !== event.pointerId) return;
  const drag = app.pointer, cell = drag.cell, target = app.game.target;
  const aimX = target.x + cell.seed.x * target.scale, aimY = target.y + cell.seed.y * target.scale;
  const distance = Math.hypot(drag.x - aimX, drag.y - aimY);
  if (distance <= 36) {
    cell.placed = true;
    app.game.moved += 1;
    if (app.game.readySeen) app.game.postReadyAdjustments += 1;
    if (!app.game.triggerT2) { app.game.triggerT2 = true; byId("companionLine").textContent = GAME_DATA.nodes.T.T2; }
    const anyPlaced = app.game.cells.some(piece => piece.placed);
    if (anyPlaced && !app.game.triggerT3) {
      app.game.triggerT3 = true; app.game.readySeen = true;
      byId("companionLine").textContent = GAME_DATA.nodes.T.T3;
      byId("repairStatus").textContent = "已可呈現"; byId("repairStatus").classList.add("ready");
    } else if (app.game.readySeen && app.game.postReadyAdjustments === 2 && !app.game.triggerT4) {
      app.game.triggerT4 = true; byId("companionLine").textContent = GAME_DATA.nodes.T.T4;
    }
  } else if (drag.wasPlaced && drag.y >= app.canvasSize.height * .69) {
    cell.placed = false;
    if (app.game.readySeen) app.game.removedAfterReady += 1;
  } else if (drag.wasPlaced) cell.placed = true;
  app.pointer = null; drawWorkbench();
}
function pointerCancel(event) {
  if (!app.pointer) return;
  if (app.pointer.wasPlaced) app.pointer.cell.placed = true;
  app.pointer = null; drawWorkbench();
}
function hitTestSetup() { /* hit boxes are recorded while painting each animation frame */ }
function finishWorkbench() {
  if (!app.current || !app.game) return;
  byId("companionLine").textContent = GAME_DATA.nodes.T.T5;
  const placed = app.game.cells.filter(cell => cell.placed).length;
  const allDone = placed === app.game.cells.length;
  let behavior = placed === 0 ? "B0" : "B4";
  if (allDone || app.game.postReadyAdjustments >= 3) behavior = "B3";
  else if (placed >= 2 && app.game.removedAfterReady > 0) behavior = "B4";
  else if (app.game.readySeen && app.game.postReadyAdjustments >= 1) behavior = "B2";
  else if (app.game.readySeen) behavior = "B1";
  const entry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    artifactId: app.current.id, direction: app.direction || "A0", behavior,
    placed, total: app.game.cells.length,
    placedIndices: app.game.cells.filter(cell => cell.placed).map(cell => cell.index),
    timestamp: new Date().toISOString()
  };
  app.pendingResult = entry;
  app.store.completed = [...new Set([...app.store.completed, app.current.id])];
  app.store.history.push(entry); app.store.history = app.store.history.slice(-100); saveStore();
  renderResult(entry); showScreen("result");
}

function renderResult(entry) {
  const artifact = GAME_DATA.artifacts.find(item => item.id === entry.artifactId);
  byId("resultArtifactName").textContent = artifact.name;
  byId("resultPoem").textContent = artifact.poem;
  byId("resultActionReview").textContent = GAME_DATA.nodes.B[entry.behavior];
  byId("resultDirectionReview").textContent = GAME_DATA.nodes.A[entry.direction] || GAME_DATA.nodes.A.A0;
  byId("resultFact").textContent = artifact.fact;
  byId("resultSymbolNote").textContent = artifact.note;
  byId("nextArtifactButton").textContent = "前往下一件 ›";
  drawResultArtwork(artifact, entry.placedIndices || [], entry.total);
}
function drawResultArtwork(artifact, placedIndices, totalCount) {
  const targetCanvas = byId("resultCanvas"), rect = targetCanvas.getBoundingClientRect();
  if (!rect.width || !rect.height) { requestAnimationFrame(() => drawResultArtwork(artifact, placedCount, totalCount)); return; }
  const asset = app.assetCache.get(artifact.id); if (!asset) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1); targetCanvas.width = Math.round(rect.width * dpr); targetCanvas.height = Math.round(rect.height * dpr);
  const ctx = targetCanvas.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, rect.width, rect.height);
  ctx.fillStyle = "#e8dfcd"; ctx.fillRect(0, 0, rect.width, rect.height);
  const scale = Math.min(rect.width * .78 / asset.width, rect.height * .82 / asset.height), w = asset.width * scale, h = asset.height * scale;
  const x = (rect.width - w) / 2, y = (rect.height - h) / 2;
  const placed = new Set(placedIndices);
  asset.cells.forEach((cell, index) => {
    if (!placed.has(index)) return;
    ctx.save(); ctx.beginPath();
    cell.polygon.forEach((point, k) => k ? ctx.lineTo(x + point.x * scale, y + point.y * scale) : ctx.moveTo(x + point.x * scale, y + point.y * scale));
    ctx.closePath(); ctx.clip(); ctx.drawImage(asset.canvas, x, y, w, h); ctx.restore();
    ctx.save(); ctx.beginPath();
    cell.polygon.forEach((point, k) => k ? ctx.lineTo(x + point.x * scale, y + point.y * scale) : ctx.moveTo(x + point.x * scale, y + point.y * scale));
    ctx.closePath(); ctx.strokeStyle = "#be8d37"; ctx.lineWidth = 1.8; ctx.stroke(); ctx.restore();
  });
  ctx.save(); ctx.strokeStyle = "#b48e4d"; ctx.setLineDash([4, 4]); ctx.strokeRect(x - 2, y - 2, w + 4, h + 4); ctx.restore();
}

function showJourney() {
  const entries = [...app.store.history].sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
  const host = byId("journeyEntries"); host.replaceChildren();
  if (!entries.length) {
    const note = document.createElement("p"); note.className = "hall-whisper"; note.textContent = "有已入藏的文物，但目前沒有逐次修復回顧可顯示。"; host.append(note);
  }
  for (const entry of entries) {
    const artifact = GAME_DATA.artifacts.find(item => item.id === entry.artifactId);
    const article = document.createElement("article"); article.className = "journey-entry";
    const header = document.createElement("header"), title = document.createElement("h2"), time = document.createElement("time");
    title.textContent = artifact?.name || "玉器修復";
    const date = new Date(entry.timestamp); time.dateTime = entry.timestamp; time.textContent = Number.isNaN(date.getTime()) ? "修復紀錄" : new Intl.DateTimeFormat("zh-TW", { dateStyle: "medium", timeStyle: "short" }).format(date);
    header.append(title, time);
    const direction = document.createElement("p"); direction.textContent = GAME_DATA.nodes.A[entry.direction] || GAME_DATA.nodes.A.A0;
    const action = document.createElement("p"); action.textContent = GAME_DATA.nodes.B[entry.behavior] || GAME_DATA.nodes.B.B4;
    const fact = document.createElement("p"); fact.className = "journey-fact"; fact.textContent = artifact?.fact || "";
    article.append(header, direction, action, fact); host.append(article);
  }
  const count = app.store.completed.length;
  const endingCode = count >= GAME_DATA.artifacts.length ? "C3" : count >= 3 ? "C2" : "C1";
  byId("journeyEnding").textContent = GAME_DATA.nodes.C[endingCode]; showScreen("journey");
}
function exportHistory() {
  const data = { schema: "palace-restorer-jade", version: 1, exportedAt: new Date().toISOString(), ...app.store };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob), a = document.createElement("a");
  a.href = url; a.download = "故宮不完美修復師_修復紀錄.json"; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1200);
}
function importHistory(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const incoming = JSON.parse(reader.result);
      if (incoming.schema !== "palace-restorer-jade" || incoming.version !== 1 || !Array.isArray(incoming.history) || !Array.isArray(incoming.completed)) throw new Error("檔案格式不符。");
      const valid = incoming.history.filter(entry => entry && GAME_DATA.artifacts.some(item => item.id === entry.artifactId) && GAME_DATA.nodes.B[entry.behavior] && GAME_DATA.nodes.A[entry.direction]);
      const merged = new Map([...app.store.history, ...valid].map(entry => [entry.id, entry]));
      app.store.history = [...merged.values()].sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp)).slice(-100);
      app.store.completed = [...new Set([...app.store.completed, ...incoming.completed.filter(id => GAME_DATA.artifacts.some(item => item.id === id)), ...app.store.history.map(item => item.artifactId)])];
      saveStore(); renderHall(); showMessage(`已匯入 ${valid.length} 筆修復紀錄。`, "紀錄已收妥");
    } catch (error) { showMessage(`無法匯入這份修復紀錄。${error.message ? `\n${error.message}` : ""}`, "檔案格式不符"); }
    byId("importInput").value = "";
  };
  reader.readAsText(file, "utf-8");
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
  byId("startButton").addEventListener("click", () => showScreen("pretest"));
  byId("skipPretestButton").addEventListener("click", () => finishPretest(true));
  byId("pretestBackButton").addEventListener("click", () => showScreen("home"));
  byId("pretestSkipButton").addEventListener("click", () => finishPretest(true));
  byId("enterHallButton").addEventListener("click", () => finishPretest(false));
  byId("designInfoButton").addEventListener("click", () => byId("designModal").showModal());
  byId("backToHallButton").addEventListener("click", () => { showScreen("hall"); renderHall(); });
  byId("referenceButton").addEventListener("click", () => { app.reference = !app.reference; byId("referenceButton").setAttribute("aria-pressed", String(app.reference)); drawWorkbench(); });
  byId("reshuffleButton").addEventListener("click", () => {
    if (!app.game) return;
    app.game.cells.forEach(cell => { cell.placed = false; });
    app.game.readySeen = false; app.game.postReadyAdjustments = 0; app.game.removedAfterReady = 0; app.game.triggerT2 = false; app.game.triggerT3 = false; app.game.triggerT4 = false; app.game.moved = 0;
    app.reference = true; byId("referenceButton").setAttribute("aria-pressed", "true"); byId("repairStatus").textContent = "修復進行中"; byId("repairStatus").classList.remove("ready");
    byId("companionLine").textContent = GAME_DATA.nodes.T.T1; drawWorkbench();
  });
  byId("finishButton").addEventListener("click", finishWorkbench);
  byId("tutorialAgainButton").addEventListener("click", () => byId("tutorialModal").showModal());
  byId("resultHallButton").addEventListener("click", () => { showScreen("hall"); renderHall(); });
  byId("nextArtifactButton").addEventListener("click", () => {
    const currentIndex = GAME_DATA.artifacts.findIndex(item => item.id === app.current?.id);
    const next = GAME_DATA.artifacts.slice(currentIndex + 1).find(item => !app.store.completed.includes(item.id)) || GAME_DATA.artifacts[(currentIndex + 1) % GAME_DATA.artifacts.length];
    enterWorkbench(next);
  });
  byId("journeyButton").addEventListener("click", showJourney);
  byId("journeyHallButton").addEventListener("click", () => { showScreen("hall"); renderHall(); });
  byId("exportButton").addEventListener("click", exportHistory);
  byId("importInput").addEventListener("change", event => importHistory(event.target.files?.[0]));
  const canvas = byId("repairCanvas");
  canvas.addEventListener("pointerdown", pointerDown); canvas.addEventListener("pointermove", pointerMove);
  canvas.addEventListener("pointerup", pointerUp); canvas.addEventListener("pointercancel", pointerCancel); canvas.addEventListener("lostpointercapture", pointerCancel);
  const observer = new ResizeObserver(() => {
    if (app.screen === "workbench") resizeRepairCanvas();
    if (app.screen === "hall") document.querySelectorAll(".collection-art canvas").forEach(canvas => {
      const artifact = GAME_DATA.artifacts.find(item => item.id === canvas.dataset.artifact); if (artifact) drawCollectionPreview(canvas, artifact);
    });
    if (app.screen === "result" && app.pendingResult) drawResultArtwork(GAME_DATA.artifacts.find(item => item.id === app.pendingResult.artifactId), app.pendingResult.placedIndices || [], app.pendingResult.total);
  });
  observer.observe(byId("canvasWrap")); observer.observe(byId("resultCanvas"));
  window.addEventListener("resize", () => { if (app.screen === "workbench") resizeRepairCanvas(); });
}

function bootstrap() {
  makeDialogButtonsWork(); buildPretest(); bindEvents(); useOptionalKenneyAssets();
  (async () => {
    const failures = [];
    for (const artifact of GAME_DATA.artifacts) {
      try { await loadArtifactImage(artifact); } catch (error) { failures.push({ image: artifact.image, message: error.message }); }
    }
    if (failures.length) console.warn("部分藏品圖片未能預先載入，進入關卡時會再次嘗試。", failures);
    if (app.screen === "hall") renderHall();
  })();
}

bootstrap();
