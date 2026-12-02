# THE ART OF IDENTITY — Film & Art Festival

## 專案介紹
THE ART OF IDENTITY（身份的藝術）是一個以時尚、電影與當代藝術為主題的概念影展網站。網站透過人物肖像、時尚編輯排版與影展內容，探討自我表達、社會標籤及身份認同。

## 網站頁面
- `index.html`：首頁與影展主視覺
- `about.html`：影展理念
- `films.html`：電影單元
- `exhibition.html`：視覺展覽
- `identity.html`：身份認同專題
- `contact.html`：聯絡頁面

## 技術與功能
- HTML5 語意化結構
- CSS3，並拆分為 `base.css`、`layout.css`、`components.css`、`pages.css`、`responsive.css`
- CSS Grid 排版與 RWD 響應式設計
- JavaScript 行動版導覽列及展示用表單互動
- SEO：各頁獨立 title、description、keywords、語意化標籤
- 圖片集中管理概念：`images/` 資料夾（目前示範圖片使用 Unsplash 線上圖片網址）

## 使用方式
1. 解壓縮專案。
2. 使用 VS Code 開啟 `the_art_of_identity` 資料夾。
3. 直接開啟 `index.html`，或使用 VS Code Live Server 預覽。
4. 上線前請將圖片下載至 `images/`，並把 HTML 中的圖片網址改為本機路徑。

## Vibe Coding Prompt（製作指令說明）
請建立一個名為 THE ART OF IDENTITY 的時尚藝術影展官方網站，主題為身份認同、自我表達、服裝與影像文化。視覺方向採用時尚雜誌風格，以黑、白、暗紅為主色，使用大尺寸襯線英文字、強烈留白、人物時尚攝影及編輯式排版。網站需包含 HOME、ABOUT、FILMS、EXHIBITION、IDENTITY、CONTACT 六個頁面，並具備一致的導覽列與頁尾。使用 HTML5、CSS3、JavaScript，CSS 必須拆分至 css 資料夾，圖片集中於 images 資料夾。使用 CSS Grid 建立版面，加入 RWD，確保手機、平板與桌面皆可瀏覽。每頁加入 SEO title、description、語意化 HTML。首頁需有影展主視覺、策展理念、活動單元、引言及行動呼籲。電影與展覽頁提供作品介紹；身份頁說明主題；聯絡頁提供展示用表單。程式碼需清楚命名、易於維護，並附上 README.md 說明網站架構、技術及部署方式。

## GitHub 部署
1. 登入 GitHub，建立新的 Public repository，例如 `the-art-of-identity`。
2. 將解壓縮後的所有檔案上傳至 repository 根目錄。
3. 確認 `index.html` 位於根目錄。
4. 複製 repository 網址，作為作業的 Prompt / GitHub 說明連結。

## Vercel 部署
1. 登入 Vercel，選擇 Add New → Project。
2. Import Git Repository，選擇 `the-art-of-identity`。
3. Framework Preset 選擇 Other，Build Command 與 Output Directory 留空（或依介面預設）。
4. 按 Deploy，完成後複製 Vercel 網址。

## InfinityFree 上傳
1. 登入 InfinityFree 控制台，開啟 File Manager。
2. 進入 `htdocs` 資料夾。
3. 上傳網站所有 HTML 檔案，以及 `css`、`js`、`images` 資料夾。
4. 確認首頁檔名為 `index.html`。
5. 使用自己的網域測試首頁與所有分頁連結。

## 注意事項
- 電影名稱與介紹為本次影展概念企劃的示意內容，不代表實際上映影片。
- 聯絡表單目前僅有前端互動，不會寄送電子郵件。
- 線上示範圖片需連網才能顯示；正式交作業前建議下載圖片並存放在 `images/` 資料夾，並確認圖片使用授權。
