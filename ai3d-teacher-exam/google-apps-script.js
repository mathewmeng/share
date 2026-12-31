/**
 * AI＋3D 列印師資培訓｜實境考核自動收卷腳本 (Google Apps Script)
 *
 * 部署步驟：
 * 1. 開啟試算表「AI+3D列印師資培訓_實境考核作答紀錄」
 *    https://docs.google.com/spreadsheets/d/1CjCFFodbBlMOJJxWtIf3YsZCgF6Tb2QlxX2KsHe9FOc/edit
 * 2. 點上方選單「擴充功能」→「Apps Script」
 * 3. 清空編輯器原本內容，將這份檔案全部貼上並儲存 (Ctrl+S)
 * 4. 點右上角「部署」→「新增部署作業」→ 類型選「網頁應用程式」
 *    - 執行身分：我 (你的帳號)
 *    - 誰可以存取：所有人
 * 5. 點「部署」並授權，複製產生的 `/exec` 網址
 * 6. 把 `/exec` 網址貼到 index.html 最上方的 GAS_WEBAPP_URL 常數中即可（或貼回對話讓助手幫你更新並推上 GitHub）
 */

const SHEET_NAME = "工作表1";

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const raw = (e && e.postData && e.postData.contents) || "{}";
    const data = JSON.parse(raw);

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];

    const answers = data.answers || {};
    const timestamp = data.submittedAt
      ? new Date(data.submittedAt)
      : new Date();
    const formattedTime = Utilities.formatDate(
      timestamp,
      "Asia/Taipei",
      "yyyy/MM/dd HH:mm:ss"
    );

    const row = [
      formattedTime,
      String(data.name || "").trim(),
      String(data.group || "").trim(),
      String(answers.q1 || ""),
      String(answers.q2 || ""),
      String(answers.q3 || ""),
      String(answers.q4 || ""),
      String(answers.q5 || ""),
      String(answers.q6 || ""),
      String(answers.q7 || ""),
      String(answers.q8 || ""),
    ];

    sheet.appendRow(row);

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, row: sheet.getLastRow() })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ ok: true, message: "AI+3D 師培考核收卷端點運作中" })
  ).setMimeType(ContentService.MimeType.JSON);
}
