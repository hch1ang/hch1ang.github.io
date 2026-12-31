
(function () {
  /* ---------- 移动端导航折叠 ---------- */
  var navToggle = document.getElementById('navToggle');
  var navPanel = document.getElementById('navPanel');
  var navLinks = navPanel.querySelectorAll('a');

  navToggle.addEventListener('click', function () {
    var open = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!open));
    navPanel.classList.toggle('open', !open);
  });

  navLinks.forEach(function (a) {
    a.addEventListener('click', function () {
      if (window.matchMedia('(max-width: 1023px)').matches) {
        navToggle.setAttribute('aria-expanded', 'false');
        navPanel.classList.remove('open');
      }
      navLinks.forEach(function (l) { l.classList.remove('active'); });
      a.classList.add('active');
    });
  });

  /* ---------- 搜索 + 标签筛选 ---------- */
  var searchInput = document.getElementById('searchInput');
  var chips = document.querySelectorAll('.chip');
  var cards = document.querySelectorAll('#cardGrid .card');
  var filterEmpty = document.getElementById('filterEmpty');
  var currentTag = 'all';

  function applyFilter() {
    var kw = (searchInput.value || '').trim().toLowerCase();
    var visible = 0;
    cards.forEach(function (card) {
      var tag = card.getAttribute('data-tag') || '';
      var text = card.textContent.toLowerCase();
      var okTag = (currentTag === 'all') || (tag === currentTag);
      var okKw = kw === '' || text.indexOf(kw) !== -1;
      var show = okTag && okKw;
      card.classList.toggle('hide', !show);
      if (show) visible++;
    });
    filterEmpty.classList.toggle('show', visible === 0);
  }

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) {
        c.classList.remove('selected');
        c.setAttribute('aria-pressed', 'false');
      });
      chip.classList.add('selected');
      chip.setAttribute('aria-pressed', 'true');
      currentTag = chip.getAttribute('data-tag');
      applyFilter();
    });
  });

  searchInput.addEventListener('input', applyFilter);

  /* ---------- Toast ---------- */
  var toast = document.getElementById('toast');
  var toastTimer = null;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('show');
    }, 2200);
  }

  /* ---------- 点赞 ---------- */
  var likeBtn = document.getElementById('likeBtn');
  var likeCount = document.getElementById('likeCount');
  var baseLikes = 128;
  var liked = false;

  likeBtn.addEventListener('click', function () {
    liked = !liked;
    likeBtn.classList.toggle('liked', liked);
    likeBtn.setAttribute('aria-pressed', String(liked));
    likeCount.textContent = String(liked ? baseLikes + 1 : baseLikes);
    showToast(liked ? '感谢认可，已记录你的点赞' : '已取消点赞');
  });

  /* ---------- 收藏 ---------- */
  var favBtn = document.getElementById('favBtn');
  var favLabel = document.getElementById('favLabel');
  var faved = false;

  favBtn.addEventListener('click', function () {
    faved = !faved;
    favBtn.classList.toggle('faved', faved);
    favBtn.setAttribute('aria-pressed', String(faved));
    favLabel.textContent = faved ? '已收藏' : '收藏指南';
    showToast(faved ? '已加入收藏，可在本机再次打开' : '已取消收藏');
  });

  /* ---------- 复制链接 ---------- */
  var copyBtn = document.getElementById('copyBtn');
  copyBtn.addEventListener('click', function () {
    var url = window.location.href;
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = url;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () {
        showToast('链接已复制，快分享给需要的家长吧');
      }).catch(function () {
        fallback();
        showToast('链接已复制，快分享给需要的家长吧');
      });
    } else {
      fallback();
      showToast('链接已复制，快分享给需要的家长吧');
    }
  });

  /* ---------- 分享提示 ---------- */
  var shareBtn = document.getElementById('shareBtn');
  shareBtn.addEventListener('click', function () {
    if (navigator.share) {
      navigator.share({
        title: document.title,
        text: '女儿胸互看宝宝知道：亲子成长知识与科学育儿指南',
        url: window.location.href
      }).catch(function () {});
    } else {
      showToast('可复制本页链接，发送到微信或家庭群分享');
    }
  });

  /* ---------- FAQ 展开折叠 ---------- */
  var faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function (item) {
    var btn = item.querySelector('.faq-q');
    var panel = item.querySelector('.faq-a');
    btn.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      item.classList.toggle('open', !isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
      panel.style.maxHeight = isOpen ? '0px' : (panel.scrollHeight + 'px');
    });
  });

  /* ---------- 回到顶部 ---------- */
  var toTop = document.getElementById('toTop');
  function toggleToTop() {
    toTop.classList.toggle('show', window.scrollY > 400);
  }
  window.addEventListener('scroll', toggleToTop, { passive: true });
  toggleToTop();

  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();
