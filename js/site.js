/* 공용 동작 (2026-12): 서브메뉴에서 지금 페이지 탭이 보이도록 가로 위치 맞춤 */
(function () {
  function fit() {
    var bar = document.querySelector('.sub-nav-inner');
    var on = bar && bar.querySelector('a.active');
    if (!on || bar.scrollWidth <= bar.clientWidth) return;
    bar.scrollLeft = on.offsetLeft - (bar.clientWidth - on.offsetWidth) / 2;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fit); else fit();
})();
