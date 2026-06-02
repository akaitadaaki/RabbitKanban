// text-utils.js - テキスト処理ユーティリティ

function escapeHtml(text) {
  return text.replace("<", "&lt;").replace(">", "&gt;");
}

function highlightSearchText(text, keyword) {
  if (!keyword) {
    return text;
  }
  return text.replace(keyword, "<mark>" + keyword + "</mark>");
}
