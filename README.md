# 力丞實業有限公司－維修工作室網站

以 Astro + Vanilla CSS/JavaScript 建置的繁體中文企業形象與需求登記網站

## 使用 GitHub 免費發布

1. 登入 https://github.com/ ，建立一個 **Public** repository，建議名稱 `liccheng-site`。
2. 將本專案資料夾內的所有檔案與資料夾上傳至 repository 根目錄（包含隱藏的 `.github` 資料夾）。
3. 將 GitHub 預設分支設為 `main`，並確認 `.github/workflows/deploy.yml` 已出現在檔案列表。
4. 開啟 repository 的 **Settings → Pages**，在 **Build and deployment → Source** 選擇 **GitHub Actions**。
5. 開啟 **Actions**，等待 `Deploy Astro site to GitHub Pages` 工作流程全部成功。
6. 網址通常會是 `https://<你的GitHub帳號>.github.io/liccheng-site/`。可在 **Settings → Pages** 查看實際網址。

之後每次把更新推送到 `main`，GitHub Actions 都會自動重新建置並發布。

## 本機開發

```bash
npm install
npm run dev
```

## 建置與預覽

```bash
npm run build
npm run preview
```

## 上線前必須確認

1. `src/data/shopInfo.ts` 中的公司資訊、電話、地址、營業時間
2. LINE ID `@lab-repair` 是 placeholder，官方帳號連結／ID
3. `src/data/repairLogs.ts` 的案例資料，已在網站標示
4. 線上需求表單目前只在瀏覽器產生摘要與單號，不會將資料傳送到伺服器。正式收件於line/email/phone
5. GitHub Pages 免費提供靜態網站託管；本專案目前不包含後端資料庫或表單收件服務

## 專案結構

- `src/components/`：頁首、首頁主視覺、服務、案例、流程、表單、頁尾與手機操作列
- `src/data/`：工作室資訊、服務項目與案例資料
- `src/layouts/`：共用 SEO 與頁面框架
- `src/pages/index.astro`：首頁組裝
- `src/styles/global.css`：完整設計系統與響應式樣式
- `.github/workflows/deploy.yml`：GitHub Actions 自動部署流程
<img width="517" height="1088" alt="image" src="https://github.com/user-attachments/assets/d3710227-1dc3-4d0f-8b47-1318285842d5" />


## 目前狀態(2026/12/02)

- 網站已成功部署至 Cloudflare Pages。
- 公司網域：[https://www.lichengind.com/](https://www.lichengind.com/)
- GitHub Pages 仍保留作為備援：
  [https://ew900115.github.io/liccheng-site/](https://ew900115.github.io/liccheng-site/)
- 網站目前在公司網域可正常載入。
- 內部資源路徑已使用 `import.meta.env.BASE_URL`，因此網站可同時正常運作於 GitHub Pages 與公司網域。

## 部署設定

- 部署平台：Cloudflare Pages
- GitHub 儲存庫：[https://github.com/ew900115/licheng-site](https://github.com/ew900115/licheng-site)
- 正式分支：`main`
- 建置指令：`npm run build`
- 建置輸出資料夾：`dist`
- 部署指令：無
- 預覽指令：無
