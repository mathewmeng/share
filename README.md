# Soulmeng Share Links Hub (`mathewmeng/share`)

專門用來集中管理**活動簡報、合作工作坊頁面、臨時展示或客戶專屬分享連結**的靜態空間，避免這類單次活動或含合作夥伴 LOGO 的頁面佔據個人品牌主站（`soulmeng.com`）或 GitHub 首頁版面。

## 設計原則
- **不設公開目錄**：根目錄 `index.html` 不會列出其他活動連結，只有拿到完整網址的人才能打開對應子資料夾。
- **防搜尋引擎收錄**：已加入 `robots.txt` 與 `noindex, nofollow`，避免單次合作頁面被搜尋引擎收錄。
- **統一網址規則**：
  - GitHub Pages：`https://mathewmeng.github.io/share/<專案代號>/`
  - 自訂網域上線後：`https://soulmeng.com/share/<專案代號>/`

## 目前收錄的分享連結
- `tomtom-future-record-player/` — 未來唱片機工作坊（WINWIN × 通騰科技合作版）
  - 連結：https://mathewmeng.github.io/share/tomtom-future-record-player/
- `ai3d-teacher-training/` — AI＋3D 列印小職人｜師資培訓簡報（WINWIN 2027 冬令營）
  - 連結：https://soulmeng.com/share/ai3d-teacher-training/

## 未來如何新增分享頁
1. 在根目錄新增一個英文小寫子資料夾，例如 `2027-workshop-demo/`。
2. 把該次活動的 `index.html`（及需要的圖片／媒體檔）放進該資料夾，並建議在 `<head>` 加上：
   ```html
   <meta name="robots" content="noindex, nofollow" />
   ```
3. 推送到 `main` 分支後，約 30–60 秒即可透過 `.../share/2027-workshop-demo/` 分享給對方。
