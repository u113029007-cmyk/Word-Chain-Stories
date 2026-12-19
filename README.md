# Word Chain Stories｜故事接龍

英文文字接龍闖關遊戲：讀一句故事，接住最後一個有意義的字，寫出自己的英文句子。
AI 批改拼字、文法和語意並計分，每關寫 3 句、平均 70 分過關，拿到一片拼圖；拼完五片就是整本書的封面。

## 檔案

| 檔案 | 內容 |
|---|---|
| `index.html` | 畫面結構：首頁、選書、拼圖選關、對話闖關，以及設定、單字本、學習紀錄等視窗 |
| `styles.css` | 介面樣式 |
| `app.js` | 遊戲主程式（規則檢查、RAG 檢索、AI 串接、計分、進度、動物夥伴、操作指南） |
| `books.js` | 8 本公版書的原文，每本切成 5 關 |
| `images/` | 8 張拼圖底圖 |

## 本機測試

直接用瀏覽器打開 `index.html` 就能玩。

1. 第一次打開會自動播放操作指南（之後可以在 設定 → 操作指南 重看）
2. 右上角齒輪 → API key：貼上 Groq 或 Gemini 金鑰。不知道怎麼拿，頁面裡有教學連結
3. 沒有金鑰也可以在 API key 頁最下面勾選「示範模式」。示範模式不連 AI，分數和回應都是固定規則產生的

## 放上 GitHub Pages

1. 在 GitHub 建一個新的 repository（Public）
2. 上傳 `index.html`、`styles.css`、`app.js`、`books.js`、`README.md` 和 `images` 資料夾到 repository 根目錄
3. Settings → Pages → Branch 選 `main`、資料夾選 `/ (root)` → Save
4. 等一兩分鐘，網址會是 `https://你的帳號.github.io/repository名稱/`

**金鑰不要寫進任何檔案。** 金鑰只存在使用者自己的瀏覽器（localStorage），不會上傳。

## 遊戲規則（可在 app.js 最上方調整）

- `ROUNDS_PER_LEVEL = 3`：每關寫 3 句
- `PASS_SCORE = 70`：平均 70 分過關
- `START_RULE_FROM = 2`：第 3 關起要「以接龍字開頭」，第 1、2 關只要「句子裡用到」

配分：拼字 40 ＋ 文法 40 ＋ 語意 20 ＝ 100。

## 設定

| 分類 | 可以做什麼 |
|---|---|
| API key | 貼 Groq、Gemini 金鑰；金鑰教學；示範模式 |
| AI 模型 | 批改用 Groq 或 Gemini、選模型、選 RAG 用的 embedding 模型 |
| 批改標準 | 依書的等級（預設，A1、A2 寬鬆，B1、B2 標準）／寬鬆／標準／嚴格。選擇會直接寫進 AI 的批改提示 |
| 聊天夥伴 | 6 隻動物（貓頭鷹、兔子、小貓、天鵝、狐狸、老鼠），每隻有自己的說話個性 |
| 字體 | 英文字體 5 種（Book、Classic、Round、Handwriting、Typewriter）、字的大小 3 種 |
| 操作指南 | 重看聚光燈教學 |
| 闖關進度 | 清除進度（單字本和學習紀錄不會被刪） |

## 每一句送出後會發生什麼

1. **規則檢查（程式，不用 AI）**：有沒有用到接龍字、第 3 關起是不是用它開頭
2. **AI 批改**：分數卡列出拼字、文法問題和修改後的句子。程式會再檢查一次：修改照抄原句就不顯示；修改後的句子少了接龍字會提醒
3. **動物夥伴回應**：先像朋友一樣回應句子的內容；句子有錯時，再用角色口吻小聲提醒一句
4. **RAG 找下一句**：拿你句子最後一個有意義的字，到原文裡找最相關的句子接下去；找不到就照順序接。檢索過程收在「RAG 檢索過程」裡

三句寫完，結果直接接在對話最下面（不跳出視窗），可以回顧整段原文和修改建議。

## 書目（8 本，每個等級 2 本；原文都來自 Project Gutenberg，美國公版）

| 等級 | 書名 | 原文來源 | 拼圖插圖 |
|---|---|---|---|
| A1 | The Aesop for Children（選 5 篇） | https://www.gutenberg.org/ebooks/19994 | Milo Winter，1919（Gutenberg） |
| A1 | The Tale of Tom Kitten, Beatrix Potter | https://www.gutenberg.org/ebooks/14837 | Beatrix Potter，1907（Gutenberg） |
| A2 | The Tale of Peter Rabbit, Beatrix Potter | https://www.gutenberg.org/ebooks/14838 | Beatrix Potter，1902（Gutenberg） |
| A2 | The Ugly Duckling, H. C. Andersen | https://www.gutenberg.org/ebooks/32571 | Theo van Hoytema 英文版封面，1894（Rijksmuseum，公版） |
| B1 | The Gift of the Magi, O. Henry | https://www.gutenberg.org/ebooks/7256 | Juan de Flandes《The Adoration of the Magi》（National Gallery of Art，開放公版） |
| B1 | The Emperor's New Clothes, H. C. Andersen | https://www.gutenberg.org/ebooks/17860 | Edmund Dulac，1911（Gutenberg） |
| B2 | The Red-Headed League, Arthur Conan Doyle | https://www.gutenberg.org/ebooks/1661 | Sidney Paget，The Strand Magazine，1891（Old Book Illustrations） |
| B2 | Rip Van Winkle, Washington Irving | https://www.gutenberg.org/ebooks/60976 | Arthur Rackham，1905（Gutenberg） |

選書頁的書封和動物夥伴的頭像都是程式用 SVG 畫的原創圖案。等級對應（A1 到 B2）是依 Gutenberg 的易讀度分數與內容判斷，不是官方分級。
The Gift of the Magi 原書沒有插圖，所以改用書名典故（東方三賢士送禮）的古典畫作。

## 學習功能

- **點字查中文**：點故事句裡的任何英文字，AI 依這個句子的語境給中文解釋，可以加入單字本
- **聽發音**：單字卡和單字本的喇叭按鈕會念出這個字，並顯示音標。優先播放 Free Dictionary API（dictionaryapi.dev）提供的真人錄音；沒有錄音的字改用瀏覽器內建的英文語音
- **單字本與小測驗**：單字存在瀏覽器裡；可以用單字本出 5 題選擇題測驗
- **學習紀錄**：寫過幾句、平均分數、最近 7 天、最常犯的錯、每本書的進度
- **進度保存**：關卡玩到一半離開，回來會接續；三句寫完才結算

## 使用的模型

| 用途 | 可選 | 說明 |
|---|---|---|
| 批改、夥伴回應、查單字 | Groq（openai/gpt-oss-20b 或 gpt-oss-120b）或 Gemini | 在設定裡選；Groq 回應較快 |
| RAG 相似度排序 | Gemini embedding | 沒有 Gemini 金鑰時改用「共同詞」比對 |

- Groq 呼叫時把推理程度設為 low、不回傳推理過程，並要求固定格式的 JSON；模型不接受時會自動改用較寬鬆的格式
- Groq 額度用完或連不上時，這一句會自動改用 Gemini 批改，並在對話中通知
- 換模型時會立刻送一個小測試；遊戲中模型不能用（找不到或沒權限），會自動改試清單裡的其他模型

## 字體來源

介面中文用 Noto Sans TC；英文字體 Fraunces、EB Garamond、Nunito、Patrick Hand、Courier Prime，都由 Google Fonts 載入。
