# 樹林誌｜樹林教會九十週年典藏

「樹林誌」是樹林基督長老教會九十週年（1927–2017）紀念特刊的靜態典藏網站。網站整理九十週年紀念網站的編年史、文章、照片與清冊，讓讀者能在同一個入口瀏覽歷史內容。

## 網站功能

- **特刊首頁**：瀏覽年代封面、精選故事與導覽入口。
- **典藏目錄**：依標題關鍵字、資料類型及保存狀態搜尋收錄項目，並分頁瀏覽。
- **影像典藏**：瀏覽照片，使用燈箱查看大圖及前後切換。
- **原站編年史**：保留整理後的原始頁面與相關導覽。
- **內容清冊**：提供可瀏覽的清冊，以及 CSV 格式的頁面和媒體清單。

## 專案內容

```text
.
├── README.md
└── dist/
    ├── index.html                 # 特刊首頁與互動典藏介面
    ├── journal.css                # 特刊介面樣式
    ├── journal.js                 # 導覽、搜尋、目錄及影像互動
    ├── data.js                    # 目錄及照片資料
    └── archive/
        ├── index.html             # 九十週年編年史首頁
        ├── catalog.html           # 原站內容清冊
        ├── inventory.csv          # 頁面清冊
        ├── media-inventory.csv    # 媒體與缺件清冊
        ├── pages/                 # 保存的文章及內容頁
        ├── media/                 # 保存的圖片及媒體
        └── style.css              # 編年史樣式
```

## 本機預覽

本專案為純靜態網站，不需安裝套件或建置。可直接用瀏覽器開啟 `dist/index.html`；若想用本機 HTTP 伺服器預覽，可在專案根目錄執行：

```bash
python3 -m http.server 8000 --directory dist
```

接著瀏覽 <http://localhost:8000>。編年史入口位於 `/archive/`，原站清冊位於 `/archive/catalog.html`。

## 部署至 GitHub Pages

此儲存庫可將 `dist/` 作為網站根目錄發布：

1. 開啟 GitHub 儲存庫的 **Settings → Pages**。
2. 在 **Build and deployment** 選擇 **Deploy from a branch**。
3. 選擇 `main` 分支及 `/dist` 資料夾，儲存設定。
4. 等待 GitHub Pages 完成發布；專案網站網址通常為 `https://<帳號>.github.io/<儲存庫名稱>/`。

網站檔案使用相對路徑，可部署在 GitHub Pages 專案子路徑下。

## 典藏說明

本專案以保存與查閱為目的。清冊會標示內容的保存狀態；部分條目或原站外部服務可能僅保留來源連結，未必能離線瀏覽。若要補入或更新典藏內容，請同步更新對應頁面、媒體、清冊，以及首頁使用的 `dist/data.js`。

## 來源

典藏內容整理自[樹林基督長老教會九十週年紀念網站](https://slpct.tw/anniversary/)。
