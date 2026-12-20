# AI的習醫時代-脈象 · The AI Era of Learning Medicine — Pulse

[繁體中文](#繁體中文) · [English](#english)

---

## 繁體中文

**AI的習醫時代-脈象**是一個可離線使用的互動式 PWA，用來學習中醫二十八脈：動態脈波、指感模擬、寸關尺與臟腑對應、辨脈小測驗。介面與內容支援 **繁體中文／简体中文／English／日本語**。

> ⚠️ 本專案僅供教學與學習參考。脈象波形只是指感的視覺化示意，不能用來自我診斷，也不能取代專業中醫師的診療。

### 功能
- 二十八脈資料庫：名稱、拼音、節律、指感、主病、古籍口訣（《瀕湖脈學》等）
- 雙腕脈動動畫：輕取／中取／沉取三種指力的指感模擬
- 脈象比較：任選兩種脈象疊圖比較
- 寸關尺定位與六部脈象、臟腑對應總表
- 看波辨脈小測驗（提示會自動遮住答案）
- 我的收藏、離線使用、可安裝到主畫面
- 四種語言即時切換（繁／简／EN／日），選擇會被記住

### 在本機執行
不需要建置，直接用任何靜態伺服器開啟即可：

```bash
python3 -m http.server 8080
# 瀏覽器開啟 http://localhost:8080
```

請不要直接雙擊 `index.html`（`file://`）：這樣無法註冊 Service Worker，也無法安裝 PWA（頁面本身仍可使用）。

### 部署到 GitHub Pages
1. 把本專案所有檔案放在 repo 根目錄。
2. 到 **Settings → Pages**，Source 選 **Deploy from a branch**，Branch 選 `main`、資料夾 `/ (root)`。
3. 等待部署完成，網址為 `https://<你的帳號>.github.io/<repo 名稱>/`（GitHub Pages 是 HTTPS，可正常安裝 PWA）。

### 專案結構
| 檔案 | 說明 |
|---|---|
| `index.html` | 應用程式主體（介面、脈象資料、動畫與邏輯） |
| `i18n.js` | 四語系翻譯資料與切換引擎（简体由繁體自動轉換） |
| `sw.js` | Service Worker（離線快取） |
| `manifest.webmanifest` | PWA 設定 |
| `tailwind-local.css` | 預先編譯的 Tailwind CSS（已提交，部署時不需再建置） |
| `tailwind.config.js`、`src/input.css`、`package.json` | 修改樣式時重新編譯 CSS 用 |
| `icons/` | App 圖示（含 maskable 與 SVG 原稿） |

### 開發備忘
- **改畫面樣式（新增 Tailwind class）**：`npm install && npm run build`，重新產生 `tailwind-local.css`。
- **發版**：每次修改後，遞增 `sw.js` 的 `CACHE_VERSION`，否則已安裝的使用者可能看到舊版。
- **新增或修改文字**：繁體原文寫在 `index.html`；英文與日文譯文寫在 `i18n.js`（以繁體原文為索引鍵）；簡體會自動轉換。
- **檢查 PWA**：DevTools → Application：Manifest 沒有警告、Service Worker 為 activated、勾選 Offline 後重新整理仍可開啟。

### 歡迎貢獻
歡迎透過 Issue／Pull Request 回報內容錯誤（例如脈象定義、分類、古籍引文）、改善翻譯或介面。涉及中醫內容的修改，請盡量附上出處（教材或古籍章節）。

### 資料來源與說明
- 脈象分類與定義依《中醫診斷學》教材體系；口訣主要出自《瀕湖脈學》。寸關尺分候採《景岳全書》說法，《脈經》另有小腸配左寸、大腸配右寸之說，各家略有差異，介面中已註明。
- 疾脈口訣的出處待考（《瀕湖脈學》為二十七脈，不含疾脈），介面中已標示為後世補充。
- 英文、日文譯文為專案貢獻者撰寫，歡迎校正。

### 授權
以 [MIT License](LICENSE) 釋出。

---

## English

**The AI Era of Learning Medicine — Pulse** is an offline-capable, interactive PWA for studying the 28 pulse types of Traditional Chinese Medicine: animated waveforms, finger-feel simulation, Cun-Guan-Chi (寸關尺) positions with organ correspondences, and a pulse-recognition quiz. The UI and content are available in **Traditional Chinese, Simplified Chinese, English and Japanese**.

> ⚠️ For education and study reference only. The waveforms are a visual aid for finger sensation; they must not be used for self-diagnosis or to replace a qualified practitioner.

### Features
- Database of the 28 pulses: names, pinyin, rhythm, finger feel, indications, classical verses (e.g. *Binhu Maixue*)
- Animated dual-wrist pulse with light / middle / deep pressure simulation
- Side-by-side pulse comparison overlay
- Cun-Guan-Chi location guide and a six-position pulse–organ table
- Waveform quiz (hints automatically hide the answer)
- Favorites, offline use, installable to the home screen
- Instant language switching (繁 / 简 / EN / 日), remembered between visits

### Run locally
No build step is required; serve the folder with any static server:

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

Do not open `index.html` via `file://`: the Service Worker only registers on HTTPS or `localhost` (the page itself still works).

### Deploy to GitHub Pages
1. Put all files in the repository root.
2. **Settings → Pages**: Source = *Deploy from a branch*, Branch = `main`, folder = `/ (root)`.
3. Visit `https://<your-account>.github.io/<repo-name>/` once it is published (HTTPS, so the PWA is installable).

### Development notes
- **Styles:** run `npm install && npm run build` to regenerate `tailwind-local.css` when you add Tailwind classes.
- **Releases:** bump `CACHE_VERSION` in `sw.js` on every release, otherwise installed clients may keep showing the old version.
- **Text:** Traditional Chinese source text lives in `index.html`; English and Japanese translations live in `i18n.js` (keyed by the Traditional Chinese text); Simplified Chinese is converted automatically.

### Contributing
Issues and pull requests are welcome — especially corrections to TCM content (pulse definitions, classification, classical quotations), translations and UI improvements. Please cite a textbook or classical source for content changes.

### Sources & notes
- Pulse classification and definitions follow the standard *TCM Diagnostics* textbook system; verses are mainly from *Binhu Maixue*. The Cun-Guan-Chi allocation follows the *Jingyue Quanshu*; the *Maijing* assigns the small intestine to the left Cun and the large intestine to the right Cun (noted in the UI).
- The source of the verse for the racing pulse (疾脈) is unverified (*Binhu Maixue* lists 27 pulses, not including it) and is labeled as a later addition.
- English and Japanese translations were written by the project contributors; corrections are welcome.

### License
Released under the [MIT License](LICENSE).
