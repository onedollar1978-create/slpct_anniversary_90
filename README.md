# 樹林誌｜樹林教會九十週年典藏

「樹林誌」是樹林基督長老教會九十週年紀念內容的數位典藏入口，呈現教會自 1927 年起的歷史故事、文章與影像。網站以靜態檔案構成，無需安裝套件或建置即可瀏覽。

## 瀏覽網站

- **線上預覽**：<https://onedollar1978-create.github.io/slpct_anniversary_90/>（GitHub Pages 啟用並完成發布後可瀏覽）
- [特刊首頁](dist/index.html)：年代封面、精選故事、典藏搜尋與影像入口。
- [九十週年編年史](dist/archive/index.html)：保存的原站編年史首頁與導覽。
- [典藏內容清冊](dist/archive/catalog.html)：依清冊瀏覽收錄頁面。
- [頁面清冊 CSV](dist/archive/inventory.csv)
- [媒體清冊 CSV](dist/archive/media-inventory.csv)

## 主要功能

- 以不同年代瀏覽教會歷史封面與精選文章。
- 搜尋典藏標題，並依資料類型及保存狀態篩選。
- 瀏覽歷史照片、開啟大圖及切換前後照片。
- 連結保存的原站文章與編年史頁面。
- 提供 CSV 清冊，方便檢索已保存內容及媒體狀態。

## 專案結構

```text
.
├── README.md
├── .gitignore
└── dist/
    ├── index.html                 # 樹林誌首頁
    ├── journal.css                # 首頁版面樣式
    ├── journal.js                 # 首頁互動、搜尋與影像瀏覽
    ├── data.js                    # 典藏目錄及照片資料
    └── archive/
        ├── index.html             # 九十週年編年史首頁
        ├── catalog.html           # 可瀏覽的內容清冊
        ├── inventory.csv          # 頁面清冊
        ├── media-inventory.csv    # 媒體清冊
        ├── pages/                 # 保存的文章與內容頁
        ├── media/                 # 保存的影像檔案
        └── style.css              # 編年史頁面樣式
```

## 本機預覽

可直接使用瀏覽器開啟 `dist/index.html`。也可以在專案根目錄啟動簡易 HTTP 伺服器：

```bash
python3 -m http.server 8000 --directory dist
```

然後開啟 <http://localhost:8000>。編年史位於 `/archive/`，內容清冊位於 `/archive/catalog.html`。

## 發布至 GitHub Pages

GitHub Pages 可直接發布 `dist/`，不需要額外建置流程：

1. 在 GitHub 儲存庫開啟 **Settings → Pages**。
2. 在 **Build and deployment** 選擇 **Deploy from a branch**。
3. 選擇 `main` 分支與 `/dist` 資料夾，儲存設定。
4. 等待 Pages 發布完成，再由同一設定頁開啟網站連結。

預計預覽網址：<https://onedollar1978-create.github.io/slpct_anniversary_90/>。若此網址尚未開啟，請先完成上述 Pages 設定並等待部署完成。

網站內部連結採相對路徑，可部署在 GitHub Pages 的專案子目錄。

## 典藏範圍與來源

此專案保存樹林基督長老教會九十週年紀念網站的可取得頁面與媒體。部分外部影音、相簿或原站缺件仍以來源連結或清冊狀態呈現；不同項目的保存情形請參考清冊。

原始內容來源：[樹林基督長老教會九十週年紀念網站](https://slpct.tw/anniversary/)。
