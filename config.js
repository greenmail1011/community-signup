// ===== 報名系統設定（報名頁、後台共用；改這裡就好） =====
window.APP_CONFIG = {
  // Google Apps Script「網頁應用程式網址」（…/exec 結尾）。部署完貼進引號中間。
  API_URL: "https://script.google.com/macros/s/AKfycbyWJtSJAKue6DnFvyCAbDE2UTg_lxSgEVwA-bznCeeChwM3NHmWDManhS1wSVdaxnUJLQ/exec",

  // 報名頁大標題與副標
  EVENT_TITLE: "青銀飛行趣",
  EVENT_SUBTITLE: "青銀無人機體驗課程｜免費參加",

  // 主辦單位與聯絡電話（顯示在頁尾；報名者有問題可以打）
  ORG_NAME: "新竹市無人機創新科技協會",
  ORG_PHONE: "03-540-3463",

  // 管理者 Google 登入的用戶端 ID（Google Cloud 專案 hsinchu-drone）。誰能當管理者在 Code.gs 的 ADMIN_EMAILS 設定。
  GOOGLE_CLIENT_ID: "944428960229-mr558fj6iq5vkccft3mpnm5uf484m6cb.apps.googleusercontent.com",

  // 各社區活動資料：報名頁會「立刻」用這裡的資料顯示，不必等 Google 回應（約 2～5 秒）。
  // 背景仍會向 Google 試算表確認；試算表「社區設定」改了時間地點、截止或額滿，載入後會自動更新。
  // 新增社區時兩邊都加（title／subtitle 選填，只在 config.js：給不是「青銀飛行趣」的場次用，例如師訓），網頁才會一打開就出現。line 是 LINE 群組邀請連結（試算表沒填時用這裡的）；short 是對外縮網址（PicSee，指向 代碼/ 分享網址），後台會顯示並用在報名訊息與 QR。
  // date（YYYY-MM-DD，必填）：協會官網 hcdrone.org.tw「活動專區」會自動讀這份檔案，用 date 判斷「即將舉辦／歷史活動」。hidden: true 可讓某場不出現在官網；internal: true 是校內場次（官網只列出、不放報名按鈕，也不發「開放報名」消息）；category 可指定官網最新消息分類（預設：青銀社區發展，有 subtitle 的是培力課程教育）。
  COMMUNITIES: {
    beimen:  { date: "2026-11-06", name: "北門社區發展協會", time: "11/6（五）上午 9:30–10:30",   place: "新竹市經國路二段159巷24號", line: "https://line.me/ti/g/8ERJA5ttfh", short: "https://pse.is/9u2v3j" },
    gangnan:  { date: "2026-11-13", name: "港南好鄰居關懷協會",   time: "11/13（五）上午 10:00–11:00", place: "港南市民活動中心（新竹市海埔路168號）", short: "https://pse.is/9v4ne4" },
    lechao:   { date: "2026-11-14", name: "樂巢代社區管委會",       time: "11/14（六）上午 10:00–11:00", place: "新竹市香山區東華路7號", short: "https://pse.is/9v62tj" },
    jiugang: { date: "2026-11-19", name: "舊港社區發展協會", time: "11/19（四）上午 10:00–11:00", place: "新竹市北區舊港里舊港54號",  line: "https://line.me/ti/g/uSD9HVwXPq", short: "https://pse.is/9u3ck2" },
    dingpu:   { date: "2026-11-09", name: "逢春長青會・頂埔里",   time: "11/9（一）上午 10:30–11:30",  place: "頂埔市民活動中心（新竹市經國路三段5號）", line: "https://line.me/ti/g/Z_4q7NMGUV", short: "https://pse.is/9u8pms" },
    dazhuang: { date: "2026-11-25", name: "香山社區發展協會",     time: "11/25（三）上午 10:00–11:00", place: "大庄市民活動中心（新竹市宮口街30號）",   line: "https://line.me/ti/g/aArgqAbdbz", short: "https://pse.is/9u8ppy" },
    haishan:  { date: "2026-11-26", name: "海山社區發展協會",     time: "11/26（四）上午 9:00–10:00",  place: "新竹市香山區大湖路61號", short: "https://pse.is/9undlm" },
    hushan:   { date: "2026-11-27", hidden: true, name: "虎山社區發展協會",     time: "11/27（五）上午 9:30–10:30（已取消）",  place: "新竹市香山區虎山里華江街69巷50號", short: "https://pse.is/9ulzz2" },
    xiangcun:  { date: "2026-11-27", name: "香村社區發展協會",     time: "11/27（五）上午 10:00–11:00", place: "新竹市元培街262號", short: "https://pse.is/9wawag", noteTag: "已改期", note: "11/24 改期：12/16（三）→ 11/27（五），時間 10:00–11:00、地點不變" },
    changqing: { date: "2026-12-17", name: "香山區長青協會",       time: "12/17（四）上午 10:00–11:00", place: "新竹市長福街23號", short: "https://pse.is/9wawbe" },
    shuitian:  { date: "2026-12-30", name: "水田社區發展協會",     time: "12/30（三）上午 10:00–11:30", place: "新竹市北區水田里水田街98號", short: "https://pse.is/9wbus8" },
    haibin:    { date: "2026-12-29", name: "海濱社區發展協會",     time: "12/29（二）上午 10:00–11:00", place: "海濱市民活動中心（新竹市北區聖軍路26號）", short: "https://pse.is/9wrzxx" },
    meishan:   { date: "2026-12-24", name: "美山社區發展協會",     time: "12/24（四）上午 10:00–11:00", place: "美山保安宮（新竹市香山區美山里中華路五段323巷83弄45號）", short: "https://pse.is/a2rn9z" },
    // 師訓（對象是老師）：title／subtitle 會蓋過上面的 EVENT_TITLE／EVENT_SUBTITLE；title 裡的「|」後面那段用橘色
    shanjia:  { date: "2026-12-18", internal: true, name: "苗栗山佳國小", time: "12/18（五）", place: "苗栗山佳國小", line: "https://line.me/ti/g/QgDJ93mdrB", short: "https://pse.is/9u8pqq", title: "無人機|師訓", subtitle: "無人機教師研習｜苗栗山佳國小" }
  }
};
// 各社區海報：放在同一層、檔名 poster-社區代碼.jpg（例如 poster-beimen.jpg），沒有就不顯示。
