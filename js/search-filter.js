// search-filter.js - 検索・フィルター状態管理

var searchKeyword = "";
var activeFilter = "all";

function setSearchKeyword(keyword) {
  searchKeyword = keyword;
}

function setActiveFilter(columnId) {
  activeFilter = columnId;
}

function getSearchKeyword() {
  return searchKeyword;
}

function getActiveFilter() {
  return activeFilter;
}

function shouldShowCard(card) {
  if (searchKeyword != "") {
    if (card.content.indexOf(searchKeyword) == -1) {
      return false;
    }
  }
  if (activeFilter != "all") {
    if (card.columnId != activeFilter) {
      return false;
    }
  }
  return true;
}
