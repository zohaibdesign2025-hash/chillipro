(function () {
  function initScrollReveals() {
    var nodes = document.querySelectorAll('.reveal-fade');
    if (!nodes.length || !('IntersectionObserver' in window)) {
      nodes.forEach(function (n) { n.classList.add('is-visible'); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
    nodes.forEach(function (node) { observer.observe(node); });
  }

  function initNavbar() {
    var navbar = document.querySelector('[data-kora-navbar]');
    var megamenu = document.querySelector('[data-kora-megamenu]');
    var shopTrigger = document.querySelector('[data-kora-shop-trigger]');
    if (navbar && navbar.dataset.transparent === 'true') {
      window.addEventListener('scroll', function () {
        if (window.scrollY > 40) {
          navbar.classList.add('is-scrolled');
          navbar.classList.remove('is-transparent');
        } else {
          navbar.classList.remove('is-scrolled');
          navbar.classList.add('is-transparent');
        }
      }, { passive: true });
    }
    if (shopTrigger && megamenu) {
      shopTrigger.addEventListener('click', function () {
        megamenu.classList.toggle('is-open');
      });
      shopTrigger.addEventListener('mouseenter', function () {
        megamenu.classList.add('is-open');
      });
      var wrap = navbar.closest('.kora-header-wrap');
      if (wrap) {
        wrap.addEventListener('mouseleave', function () {
          megamenu.classList.remove('is-open');
        });
      }
    }
  }

  function initSlideshows() {
    document.querySelectorAll('[data-kora-slideshow]').forEach(function (root) {
      var slides = root.querySelectorAll('.kora-slide');
      var dots = root.querySelectorAll('[data-slide-dot]');
      if (slides.length <= 1) return;
      var index = 0;
      var intervalMs = parseInt(root.dataset.interval || '5500', 10);
      var timer = null;

      function show(i) {
        index = (i + slides.length) % slides.length;
        slides.forEach(function (s, idx) {
          s.classList.toggle('is-active', idx === index);
        });
        dots.forEach(function (d, idx) {
          d.classList.toggle('is-active', idx === index);
        });
      }

      function start() {
        stop();
        timer = setInterval(function () { show(index + 1); }, intervalMs);
      }
      function stop() {
        if (timer) clearInterval(timer);
      }

      var prev = root.querySelector('[data-slide-prev]');
      var next = root.querySelector('[data-slide-next]');
      if (prev) prev.addEventListener('click', function () { show(index - 1); start(); });
      if (next) next.addEventListener('click', function () { show(index + 1); start(); });
      dots.forEach(function (dot, idx) {
        dot.addEventListener('click', function () { show(idx); start(); });
      });

      root.addEventListener('mouseenter', stop);
      root.addEventListener('mouseleave', start);
      start();
    });
  }

  function formatMoney(cents) {
    var dollars = (cents / 100).toLocaleString('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    });
    return '$' + dollars;
  }

  function refreshCartDrawer() {
    fetch('/cart.js')
      .then(function (r) { return r.json(); })
      .then(function (cart) {
        var countBadges = document.querySelectorAll('[data-cart-count]');
        countBadges.forEach(function (b) {
          b.textContent = cart.item_count > 0 ? '(' + cart.item_count + ')' : '';
        });

        var container = document.querySelector('[data-cart-items]');
        var checkoutBtn = document.querySelector('[data-cart-checkout-btn]');
        if (!container) return;

        if (cart.items.length === 0) {
          container.innerHTML = '<p style="color:var(--color-muted);font-size:15px;padding:16px 0;">Your cart is currently empty.</p>';
          if (checkoutBtn) checkoutBtn.textContent = 'CHECKOUT';
          return;
        }

        container.innerHTML = cart.items.map(function (item) {
          return (
            '<div style="display:flex;gap:16px;padding:18px 0;border-bottom:1px solid var(--color-border);">' +
              '<a href="' + item.url + '" style="width:88px;height:88px;background:var(--color-sand);flex-shrink:0;padding:8px;display:flex;align-items:center;justify-content:center;">' +
                '<img src="' + (item.image || '') + '" alt="' + item.product_title + '" style="width:100%;height:100%;object-fit:contain;" />' +
              '</a>' +
              '<div style="flex:1;min-width:0;display:flex;flex-direction:column;justify-content:space-between;">' +
                '<div style="display:flex;justify-content:space-between;gap:8px;">' +
                  '<div>' +
                    '<div style="font-size:15px;">' + item.product_title + '</div>' +
                    '<div style="font-size:11px;color:var(--color-muted);margin-top:4px;">' + (item.variant_title || '') + '</div>' +
                  '</div>' +
                  '<div class="tabular-nums" style="font-size:14px;">' + formatMoney(item.final_line_price) + '</div>' +
                '</div>' +
                '<div style="display:flex;align-items:center;justify-content:space-between;padding-top:12px;">' +
                  '<div style="display:inline-flex;align-items:center;gap:12px;font-size:12px;">' +
                    '<button type="button" data-cart-qty="' + item.key + '" data-next-qty="' + (item.quantity - 1) + '" style="background:none;border:0;cursor:pointer;padding:2px 6px;">−</button>' +
                    '<span class="tabular-nums">' + item.quantity + '</span>' +
                    '<button type="button" data-cart-qty="' + item.key + '" data-next-qty="' + (item.quantity + 1) + '" style="background:none;border:0;cursor:pointer;padding:2px 6px;">+</button>' +
                  '</div>' +
                  '<button type="button" data-cart-qty="' + item.key + '" data-next-qty="0" style="background:none;border:0;cursor:pointer;font-size:10px;letter-spacing:0.06em;text-transform:uppercase;color:var(--color-muted);">REMOVE</button>' +
                '</div>' +
              '</div>' +
            '</div>'
          );
        }).join('');

        if (checkoutBtn) {
          checkoutBtn.textContent = 'CHECKOUT – ' + formatMoney(cart.total_price);
        }
      });
  }

  function initDrawersAndAjaxCart() {
    document.addEventListener('click', function (e) {
      var openBtn = e.target.closest('[data-open-drawer]');
      if (openBtn) {
        var target = document.getElementById(openBtn.dataset.openDrawer);
        if (target) target.classList.add('is-open');
      }

      var closeBtn = e.target.closest('[data-close-drawer]');
      if (closeBtn) {
        var backdrop = closeBtn.closest('.kora-drawer-backdrop');
        if (backdrop) backdrop.classList.remove('is-open');
      }

      if (e.target.classList && e.target.classList.contains('kora-drawer-backdrop')) {
        e.target.classList.remove('is-open');
      }

      var quickAdd = e.target.closest('[data-quick-add]');
      if (quickAdd) {
        e.preventDefault();
        var variantId = quickAdd.dataset.quickAdd;
        fetch('/cart/add.js', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ items: [{ id: Number(variantId), quantity: 1 }] })
        }).then(function () {
          refreshCartDrawer();
          var cartDrawer = document.getElementById('kora-cart-drawer');
          if (cartDrawer) cartDrawer.classList.add('is-open');
        });
      }

      var qtyBtn = e.target.closest('[data-cart-qty]');
      if (qtyBtn) {
        var key = qtyBtn.dataset.cartQty;
        var nextQty = Number(qtyBtn.dataset.nextQty);
        fetch('/cart/change.js', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: key, quantity: nextQty })
        }).then(refreshCartDrawer);
      }
    });

    // Predictive search inside search-drawer
    var searchInput = document.querySelector('[data-kora-search-input]');
    var resultsBox = document.querySelector('[data-kora-search-results]');
    var defaultShowcase = document.querySelector('[data-kora-search-default]');
    if (searchInput && resultsBox) {
      searchInput.addEventListener('input', function () {
        var q = searchInput.value.trim();
        if (!q) {
          resultsBox.innerHTML = '';
          if (defaultShowcase) defaultShowcase.style.display = 'grid';
          return;
        }
        if (defaultShowcase) defaultShowcase.style.display = 'none';
        fetch('/search/suggest.json?q=' + encodeURIComponent(q) + '&resources[type]=product&resources[limit]=6')
          .then(function (r) { return r.json(); })
          .then(function (data) {
            var products = (data.resources && data.resources.results && data.resources.results.products) || [];
            if (!products.length) {
              resultsBox.innerHTML = '<p style="font-size:14px;color:var(--color-muted);">No matching pieces found.</p>';
              return;
            }
            resultsBox.innerHTML = '<div class="kora-card-grid">' + products.map(function (p) {
              return (
                '<a href="' + p.url + '" class="kora-product-card">' +
                  '<div class="kora-product-card-img-wrap"><img class="kora-product-card-img" src="' + (p.image || '') + '" alt="' + p.title + '" /></div>' +
                  '<div style="display:flex;justify-content:space-between;align-items:flex-end;gap:12px;">' +
                    '<div style="font-size:13px;">' + p.title + '</div>' +
                    '<div class="tabular-nums" style="font-size:12px;color:var(--color-muted);">' + p.price + '</div>' +
                  '</div>' +
                '</a>'
              );
            }).join('') + '</div>';
          });
      });
    }

    window.KoraRefreshCart = refreshCartDrawer;
    refreshCartDrawer();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initScrollReveals();
    initNavbar();
    initSlideshows();
    initDrawersAndAjaxCart();
  });
})();
