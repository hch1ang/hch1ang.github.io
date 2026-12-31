
(function(){
  "use strict";

  /* 移动端导航折叠 */
  var navToggle = document.getElementById('navToggle');
  var siteNav = document.getElementById('siteNav');
  navToggle.addEventListener('click', function(){
    var expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    siteNav.classList.toggle('open', !expanded);
    navToggle.setAttribute('aria-label', expanded ? '展开导航菜单' : '收起导航菜单');
  });
  siteNav.addEventListener('click', function(e){
    if(e.target.tagName === 'A' && window.innerWidth < 1024){
      siteNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded','false');
    }
  });

  /* Toast */
  var toast = document.getElementById('toast');
  var toastTimer = null;
  function showToast(msg){
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toast.classList.remove('show'); }, 2000);
  }

  /* 搜索与分类筛选 */
  var searchInput = document.getElementById('docSearch');
  var searchBtn = document.getElementById('searchBtn');
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('.doc-card'));
  var resultNote = document.getElementById('resultNote');
  var emptyState = document.getElementById('emptyState');
  var currentCat = 'all';

  function filterDocs(){
    var kw = (searchInput.value || '').trim().toLowerCase();
    var visible = 0;
    cards.forEach(function(card){
      var cat = card.getAttribute('data-cat');
      var text = (card.textContent + ' ' + card.getAttribute('data-keywords')).toLowerCase();
      var matchCat = (currentCat === 'all') || (cat === currentCat);
      var matchKw = !kw || text.indexOf(kw) > -1;
      var show = matchCat && matchKw;
      card.style.display = show ? '' : 'none';
      if(show) visible++;
    });
    resultNote.textContent = '共显示 ' + visible + ' 份模板。';
    emptyState.classList.toggle('show', visible === 0);
  }

  searchBtn.addEventListener('click', function(){
    filterDocs();
    var n = resultNote.textContent;
    showToast(n.replace('共显示 ','已筛选 ').replace(' 份模板。',' 份'));
  });
  searchInput.addEventListener('input', filterDocs);
  searchInput.addEventListener('keydown', function(e){
    if(e.key === 'Enter'){ e.preventDefault(); filterDocs(); }
  });
  chips.forEach(function(chip){
    chip.addEventListener('click', function(){
      chips.forEach(function(c){ c.classList.remove('active'); });
      chip.classList.add('active');
      currentCat = chip.getAttribute('data-cat');
      filterDocs();
    });
  });

  /* 点赞与收藏 */
  cards.forEach(function(card){
    var likeBtn = card.querySelector('.like');
    var saveBtn = card.querySelector('.save');
    if(likeBtn){
      likeBtn.addEventListener('click', function(){
        var n = likeBtn.querySelector('.n');
        var liked = likeBtn.classList.toggle('liked');
        var base = parseInt(likeBtn.getAttribute('data-count'), 10);
        n.textContent = liked ? base + 1 : base;
        showToast(liked ? '已标记为有用' : '已取消标记');
      });
    }
    if(saveBtn){
      saveBtn.addEventListener('click', function(){
        var saved = saveBtn.classList.toggle('saved');
        saveBtn.textContent = saved ? '★ 已收藏' : '☆ 收藏';
        showToast(saved ? '已收藏到常用模板' : '已取消收藏');
      });
    }
  });

  /* FAQ 折叠 */
  var faqItems = Array.prototype.slice.call(document.querySelectorAll('.faq-item'));
  faqItems.forEach(function(item){
    var btn = item.querySelector('.faq-q');
    btn.addEventListener('click', function(){
      var open = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  /* 回到顶部 */
  var toTop = document.getElementById('toTop');
  window.addEventListener('scroll', function(){
    if(window.scrollY > 420){ toTop.classList.add('show'); }
    else { toTop.classList.remove('show'); }
  }, {passive:true});
  toTop.addEventListener('click', function(){
    window.scrollTo({top:0, behavior:'smooth'});
  });
})();
