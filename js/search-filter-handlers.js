// search-filter-handlers.js - 検索・フィルターイベント処理

function setupSearchListener() {
  var input = document.getElementById("searchInput");
  input.addEventListener("input", function(e) {
    handleSearch(e.target.value);
  });
}

function setupFilterListeners() {
  var buttons = document.querySelectorAll(".filter-btn");
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].onclick = function() {
      handleFilter(this.getAttribute("data-filter"));
    };
  }
}

function setupClearSearchListener() {
  var btn = document.getElementById("clearSearchBtn");
  btn.addEventListener("click", function() {
    document.getElementById("searchInput").value = "";
    setSearchKeyword("");
    renderAllCards();
  });
}

function handleSearch(keyword) {
  setSearchKeyword(keyword);
  renderAllCards();
}

function handleFilter(filterId) {
  setActiveFilter(filterId);
  var buttons = document.querySelectorAll(".filter-btn");
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].className = buttons[i].className.replace("active", "");
  }
  var active = document.querySelector('.filter-btn[data-filter="' + filterId + '"]');
  active.className += " active";
  renderAllCards();
}

function setupSearchFilterListeners() {
  setupSearchListener();
  setupFilterListeners();
  setupClearSearchListener();
}
