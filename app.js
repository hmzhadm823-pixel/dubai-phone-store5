(() => {
  'use strict';

  const STORAGE_KEY = 'dubai_phone_store_v1';
  const STORE_WHATSAPP = '201000000000'; // عدّل رقم واتساب المتجر هنا

  const IMAGE_PATHS = {
    iphone16pro: './assets/iphone16pro.jpg',
    s24ultra: './assets/s24ultra.jpg',
    iphone13_used: './assets/iphone13_used.jpg',
    iphone13pro_used: './assets/iphone13pro_used.jpg',
    earbuds: './assets/earbuds.jpg',
    bundle: './assets/bundle.jpg',
    charger: './assets/charger.jpg',
    cable: './assets/cable.jpg',
    case: './assets/case.jpg',
  };

  const DEFAULT_PRODUCTS = [
    {
      id: 'p-1',
      name: 'iPhone 16 Pro Max',
      brand: 'Apple',
      category: 'new',
      price: 68500,
      oldPrice: 71900,
      storage: '256GB',
      color: 'تيتانيوم صحراوي',
      warranty: 'ضمان سنة أبل',
      image: 'iphone16pro',
      featured: 100,
      description: 'إصدار جديد بالكامل مختوم المصنع، شاشة ProMotion 120Hz وكاميرا احترافية بدقة 48 ميجابكسل ومعالج A18 Pro.',
      createdAt: 1735200000000,
    },
    {
      id: 'p-2',
      name: 'Samsung Galaxy S24 Ultra',
      brand: 'Samsung',
      category: 'new',
      price: 54900,
      oldPrice: 58500,
      storage: '512GB',
      color: 'رمادي تيتانيوم',
      warranty: 'ضمان سنة وكيل',
      image: 's24ultra',
      featured: 96,
      description: 'هيكل تيتانيوم فائق المتانة مع قلم S-Pen مدمج، كاميرا 200 ميجابكسل ومزايا الذكاء الاصطناعي Galaxy AI.',
      createdAt: 1735190000000,
    },
    {
      id: 'p-3',
      name: 'iPhone 13 Pro مستعمل بحالة الزيرو',
      brand: 'Apple',
      category: 'used',
      price: 29800,
      oldPrice: 32500,
      storage: '256GB',
      color: 'أخضر ألبيني',
      warranty: 'ضمان 3 شهور دبي فون',
      battery: 91,
      grade: 'A+',
      checks: ['الشاشة أصلية بدون تغيير', 'Face ID يعمل بكفاءة', 'الكاميرات والصوت ممتاز', 'الهيكل بدون خدوش'],
      image: 'iphone13pro_used',
      featured: 92,
      description: 'جهاز مستعمل مفحوص بالكامل من فريق دبي فون، لم يُفتح نهائيًا، مع العلبة والكابل الأصلي.',
      createdAt: 1735180000000,
    },
    {
      id: 'p-4',
      name: 'iPhone 13 مستعمل مفحوص',
      brand: 'Apple',
      category: 'used',
      price: 21500,
      oldPrice: 23800,
      storage: '128GB',
      color: 'أسود منتصف الليل',
      warranty: 'ضمان 3 شهور دبي فون',
      battery: 88,
      grade: 'A',
      checks: ['الشاشة أصلية 100%', 'Face ID يعمل بنجاح', 'الشبكة والواي فاي ممتاز', 'حالة خارجية نظيفة جدًا'],
      image: 'iphone13_used',
      featured: 89,
      description: 'أداء سريع وكاميرا مزدوجة ممتازة مع بطارية بحالة جيدة جدًا وضمان استبدال لمدة 14 يومًا.',
      createdAt: 1735170000000,
    },
    {
      id: 'p-5',
      name: 'AirPods Pro (الجيل الثاني - USB-C)',
      brand: 'Apple',
      category: 'accessories',
      price: 11200,
      oldPrice: 12400,
      storage: 'عزل ضوضاء نشط',
      color: 'أبيض',
      warranty: 'ضمان سنة',
      image: 'earbuds',
      featured: 86,
      description: 'سماعات أصلية بعزل ضوضاء فائق، علبة شحن USB-C ومقاومة للماء والتعرق بمعيار IP54.',
      createdAt: 1735160000000,
    },
    {
      id: 'p-6',
      name: 'باقة الحماية والشحن الكاملة (3×1)',
      brand: 'Dubai Phone',
      category: 'accessories',
      price: 1650,
      oldPrice: 2050,
      storage: 'شاحن + كابل + جراب',
      color: 'أسود / أبيض',
      warranty: 'ضمان 6 شهور',
      image: 'bundle',
      featured: 94,
      description: 'توفير 400 ج.م: شاحن سريع 35W + كابل مضفر متين 2 متر + جراب MagSafe سيليكون مقاوم للصدمات.',
      createdAt: 1735150000000,
    },
    {
      id: 'p-7',
      name: 'شاحن سريع USB-C بقدرة 35W',
      brand: 'Anker',
      category: 'accessories',
      price: 890,
      oldPrice: 1050,
      storage: '35W GaN',
      color: 'أبيض',
      warranty: 'ضمان 6 شهور',
      image: 'charger',
      featured: 80,
      description: 'شحن آمن وسريع لهواتف آيفون وسامسونج مع حماية ضد الحرارة الزائدة وتذبذب الكهرباء.',
      createdAt: 1735140000000,
    },
    {
      id: 'p-8',
      name: 'كابل مضفر USB-C إلى USB-C (2 متر)',
      brand: 'Anker',
      category: 'accessories',
      price: 420,
      oldPrice: null,
      storage: '100W • 2m',
      color: 'أسود فحمي',
      warranty: 'ضمان 6 شهور',
      image: 'cable',
      featured: 75,
      description: 'كابل نسيج مضفر مقاوم للقطع والانثناء يدعم الشحن السريع ونقل البيانات بكفاءة عالية.',
      createdAt: 1735130000000,
    },
    {
      id: 'p-9',
      name: 'جراب حماية MagSafe سيليكون مطفي',
      brand: 'Dubai Phone',
      category: 'accessories',
      price: 550,
      oldPrice: 700,
      storage: 'مقاوم للصدمات',
      color: 'أسود مطفي',
      warranty: 'استبدال فوري',
      image: 'case',
      featured: 78,
      description: 'ملمس ناعم غير قابل للانزلاق مع حلقة مغناطيسية قوية وحواف مرتفعة لحماية الشاشة والكاميرات.',
      createdAt: 1735120000000,
    },
  ];

  const CATEGORY_LABELS = {
    all: 'الكل',
    new: 'جديد',
    used: 'مستعمل',
    accessories: 'إكسسوارات',
  };

  const escapeHtml = (str) =>
    String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const formatEGP = (num) => `${Number(num || 0).toLocaleString('en-US')} ج.م`;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) throw new Error('empty');
      const parsed = JSON.parse(raw);
      return {
        products: Array.isArray(parsed.products) && parsed.products.length ? parsed.products : [...DEFAULT_PRODUCTS],
        cart: Array.isArray(parsed.cart) ? parsed.cart : [],
        favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
        orders: Array.isArray(parsed.orders) ? parsed.orders : [],
        tradeIns: Array.isArray(parsed.tradeIns) ? parsed.tradeIns : [],
        theme: parsed.theme === 'dark' ? 'dark' : 'light',
      };
    } catch {
      return {
        products: [...DEFAULT_PRODUCTS],
        cart: [],
        favorites: [],
        orders: [],
        tradeIns: [],
        theme: 'light',
      };
    }
  }

  let state = loadState();
  let currentView = 'store';
  let activeCategory = 'all';
  let activeBrand = 'all';
  let searchQuery = '';
  let sortMode = 'featured';
  let toastTimer = null;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }

  function showToast(message) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    const icon = document.getElementById('themeIcon');
    if (icon) {
      icon.innerHTML =
        theme === 'dark'
          ? '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>'
          : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
    }
    saveState();
  }

  function switchView(view) {
    currentView = view;
    document.querySelectorAll('.view').forEach((el) => el.classList.remove('active'));
    document.getElementById(`view-${view}`)?.classList.add('active');
    document.querySelectorAll('[data-view]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === view);
    });
    if (view === 'favorites') renderFavorites();
    if (view === 'admin') renderAdmin();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function getImageSrc(imageKey) {
    return IMAGE_PATHS[imageKey] || IMAGE_PATHS.iphone16pro;
  }

  function populateBrandFilter() {
    const sel = document.getElementById('brandFilter');
    if (!sel) return;
    const brands = Array.from(new Set(state.products.map((p) => p.brand))).sort();
    sel.innerHTML =
      '<option value="all">كل الماركات</option>' +
      brands.map((b) => `<option value="${escapeHtml(b)}">${escapeHtml(b)}</option>`).join('');
    sel.value = brands.includes(activeBrand) ? activeBrand : 'all';
    if (sel.value === 'all') activeBrand = 'all';
  }

  function getFilteredProducts() {
    const q = searchQuery.trim().toLowerCase();
    let list = state.products.filter((p) => {
      if (activeCategory !== 'all' && p.category !== activeCategory) return false;
      if (activeBrand !== 'all' && p.brand !== activeBrand) return false;
      if (q) {
        const hay = `${p.name} ${p.brand} ${p.color || ''} ${p.storage || ''} ${p.description || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortMode === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sortMode === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sortMode === 'newest') list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    else list.sort((a, b) => (b.featured || 0) - (a.featured || 0));
    return list;
  }

  function renderProductCard(p) {
    const isFav = state.favorites.includes(p.id);
    const catLabel = CATEGORY_LABELS[p.category] || 'منتج';
    const metaPills = [];
    if (p.storage) metaPills.push(`<span class="meta-pill">${escapeHtml(p.storage)}</span>`);
    if (p.category === 'used' && p.battery) metaPills.push(`<span class="meta-pill">بطارية ${escapeHtml(p.battery)}%</span>`);
    if (p.category === 'used' && p.grade) metaPills.push(`<span class="meta-pill">درجة ${escapeHtml(p.grade)}</span>`);

    return `
      <article class="product-card">
        <div class="product-media" data-detail="${escapeHtml(p.id)}">
          <img src="${getImageSrc(p.image)}" alt="${escapeHtml(p.name)}" loading="lazy" />
          <div class="media-top">
            <span class="status-tag ${escapeHtml(p.category)}">${escapeHtml(catLabel)}</span>
            <button class="fav-btn ${isFav ? 'active' : ''}" data-fav="${escapeHtml(p.id)}" aria-label="${isFav ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            </button>
          </div>
        </div>
        <div class="product-body">
          <span class="product-brand">${escapeHtml(p.brand)}</span>
          <h3 class="product-title" data-detail="${escapeHtml(p.id)}">${escapeHtml(p.name)}</h3>
          <div class="product-meta">${metaPills.join('')}</div>
          <div class="product-footer">
            <div class="price-row">
              <span class="price">${formatEGP(p.price)}</span>
              ${p.oldPrice ? `<span class="price-old">${formatEGP(p.oldPrice)}</span>` : ''}
            </div>
            <div class="card-actions">
              <button class="btn btn-primary btn-sm btn-add" data-add="${escapeHtml(p.id)}">أضف للسلة</button>
              <button class="btn btn-outline btn-sm" data-detail="${escapeHtml(p.id)}">التفاصيل</button>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function renderCatalog() {
    populateBrandFilter();
    const grid = document.getElementById('productGrid');
    const countEl = document.getElementById('resultsCount');
    const clearBtn = document.getElementById('clearFiltersBtn');
    const list = getFilteredProducts();

    if (countEl) countEl.textContent = `عرض ${list.length} منتج`;
    if (clearBtn) {
      clearBtn.style.display = activeCategory !== 'all' || activeBrand !== 'all' || searchQuery.trim() ? 'inline-flex' : 'none';
    }

    if (!grid) return;
    if (!list.length) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1 / -1;">
          <strong>مفيش منتجات مطابقة لبحثك</strong>
          <p>جرب مسح الفلاتر أو البحث بكلمة مختلفة.</p>
        </div>
      `;
      return;
    }
    grid.innerHTML = list.map(renderProductCard).join('');
  }

  function renderFavorites() {
    const grid = document.getElementById('favoritesGrid');
    if (!grid) return;
    const favProducts = state.products.filter((p) => state.favorites.includes(p.id));
    if (!favProducts.length) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1 / -1;">
          <strong>قائمة المفضلة فاضية</strong>
          <p>اضغط على علامة القلب على أي موبايل أو إكسسوار عشان تحفظه هنا.</p>
          <button class="btn btn-primary btn-sm" id="favGoStore">تصفح المتجر</button>
        </div>
      `;
      document.getElementById('favGoStore')?.addEventListener('click', () => switchView('store'));
      return;
    }
    grid.innerHTML = favProducts.map(renderProductCard).join('');
  }

  function openDetail(productId) {
    const p = state.products.find((item) => item.id === productId);
    if (!p) return;
    const modal = document.getElementById('detailModal');
    const body = document.getElementById('detailModalBody');
    const title = document.getElementById('detailModalTitle');
    title.textContent = p.name;

    const usedReport =
      p.category === 'used'
        ? `
          <div class="inspection-box">
            <h4>تقرير فحص دبي فون ستور (${escapeHtml(p.grade || 'A')})</h4>
            <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:700;">
              <span>صحة البطارية</span>
              <span>${escapeHtml(p.battery || 90)}%</span>
            </div>
            <div class="battery-bar"><div class="battery-fill" style="width:${Math.min(100, Number(p.battery || 90))}%"></div></div>
            <div class="check-grid">
              ${(p.checks || ['الشاشة أصلية', 'الصوت والكاميرات ممتاز', 'البصمة تعمل بكفاءة', 'مفحوص بالكامل'])
                .map((c) => `<div>✓ ${escapeHtml(c)}</div>`)
                .join('')}
            </div>
          </div>
        `
        : '';

    const waText = encodeURIComponent(`أهلاً دبي فون ستور، عايز أستفسر عن: ${p.name} بسعر ${formatEGP(p.price)}`);

    body.innerHTML = `
      <div class="detail-grid">
        <div class="detail-img">
          <img src="${getImageSrc(p.image)}" alt="${escapeHtml(p.name)}" />
        </div>
        <div>
          <div style="display:flex;gap:8px;align-items:center;margin-bottom:8px;">
            <span class="status-tag ${escapeHtml(p.category)}" style="background:var(--surface-alt);">${escapeHtml(CATEGORY_LABELS[p.category])}</span>
            <span style="font-size:12.5px;color:var(--text-muted);font-weight:700;">${escapeHtml(p.brand)}</span>
          </div>
          <div class="price-row" style="margin-bottom:10px;">
            <span class="price" style="font-size:24px;">${formatEGP(p.price)}</span>
            ${p.oldPrice ? `<span class="price-old" style="font-size:14px;">${formatEGP(p.oldPrice)}</span>` : ''}
          </div>
          <p style="margin:0 0 12px;font-size:14px;color:var(--text-muted);">${escapeHtml(p.description || '')}</p>
          ${usedReport}
          <div class="specs-list">
            ${p.storage ? `<div class="spec-row"><span>المساحة / المواصفة</span><strong>${escapeHtml(p.storage)}</strong></div>` : ''}
            ${p.color ? `<div class="spec-row"><span>اللون</span><strong>${escapeHtml(p.color)}</strong></div>` : ''}
            ${p.warranty ? `<div class="spec-row"><span>الضمان</span><strong>${escapeHtml(p.warranty)}</strong></div>` : ''}
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;">
            <button class="btn btn-primary" style="flex:1;" id="modalAddBtn">أضف إلى السلة</button>
            <a class="btn btn-whatsapp" href="https://wa.me/${STORE_WHATSAPP}?text=${waText}" target="_blank" rel="noopener">اسأل واتساب</a>
          </div>
        </div>
      </div>
    `;

    document.getElementById('modalAddBtn')?.addEventListener('click', () => {
      addToCart(p.id);
      closeModal('detailModal');
      openCart();
    });
    modal.classList.add('open');
  }

  function addToCart(productId) {
    const p = state.products.find((item) => item.id === productId);
    if (!p) return;
    const existing = state.cart.find((item) => item.id === productId);
    if (existing) existing.qty += 1;
    else state.cart.push({ id: productId, qty: 1 });
    saveState();
    updateCartBadge();
    showToast(`تمت إضافة "${p.name}" للسلة`);
  }

  function toggleFavorite(productId) {
    const idx = state.favorites.indexOf(productId);
    if (idx >= 0) {
      state.favorites.splice(idx, 1);
      showToast('تمت الإزالة من المفضلة');
    } else {
      state.favorites.push(productId);
      showToast('تمت الإضافة إلى المفضلة');
    }
    saveState();
    renderCatalog();
    if (currentView === 'favorites') renderFavorites();
  }

  function updateCartBadge() {
    const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const el = document.getElementById('cartCount');
    if (el) el.textContent = String(totalQty);
  }

  function openCart() {
    renderCart();
    document.getElementById('cartDrawer').classList.add('open');
  }

  function closeModal(id) {
    document.getElementById(id)?.classList.remove('open');
  }

  function renderCart() {
    const body = document.getElementById('cartBody');
    const footer = document.getElementById('cartFooter');
    const validItems = state.cart
      .map((ci) => {
        const product = state.products.find((p) => p.id === ci.id);
        return product ? { ...ci, product } : null;
      })
      .filter(Boolean);

    if (!validItems.length) {
      body.innerHTML = `
        <div class="empty-state">
          <strong>السلة فاضية حاليًا</strong>
          <p>أضف موبايلك أو الإكسسوارات التي تحتاجها وابدأ الطلب بسهولة.</p>
        </div>
      `;
      footer.innerHTML = `<button class="btn btn-primary" style="width:100%;" data-close="cartDrawer">متابعة التسوق</button>`;
      return;
    }

    const subtotal = validItems.reduce((sum, i) => sum + i.product.price * i.qty, 0);
    const shipping = subtotal >= 10000 ? 0 : 100;
    const total = subtotal + shipping;

    body.innerHTML = `
      <div>
        ${validItems
          .map(
            (i) => `
          <div class="cart-item">
            <img src="${getImageSrc(i.product.image)}" alt="${escapeHtml(i.product.name)}" />
            <div class="cart-item-info">
              <strong>${escapeHtml(i.product.name)}</strong>
              <span>${formatEGP(i.product.price)}</span>
              <div style="display:flex;align-items:center;justify-content:space-between;margin-top:6px;">
                <div class="qty-ctrl">
                  <button data-qty-dec="${escapeHtml(i.id)}" aria-label="تقليل">−</button>
                  <span style="min-width:18px;text-align:center;font-weight:700;">${i.qty}</span>
                  <button data-qty-inc="${escapeHtml(i.id)}" aria-label="زيادة">+</button>
                </div>
                <button style="font-size:12px;color:var(--danger);font-weight:700;" data-remove-cart="${escapeHtml(i.id)}">حذف</button>
              </div>
            </div>
          </div>
        `
          )
          .join('')}
      </div>

      <form id="checkoutForm" style="margin-top:16px;display:grid;gap:10px;">
        <strong style="font-size:14px;">بيانات التوصيل</strong>
        <input class="input" id="coName" placeholder="الاسم بالكامل" required />
        <input class="input" id="coPhone" type="tel" placeholder="رقم الموبايل (مثال: 01XXXXXXXXX)" required />
        <select class="select" id="coCity">
          <option value="القاهرة">القاهرة</option>
          <option value="الجيزة">الجيزة</option>
          <option value="الإسكندرية">الإسكندرية</option>
          <option value="الدلتا / المنصورة / طنطا">الدلتا / المنصورة / طنطا</option>
          <option value="الصعيد">الصعيد</option>
          <option value="محافظة أخرى">محافظة أخرى</option>
        </select>
        <input class="input" id="coAddress" placeholder="العنوان التفصيلي" required />
        <select class="select" id="coPayment">
          <option value="الدفع عند الاستلام">الدفع عند الاستلام</option>
          <option value="إنستاباي / تحويل بنكي">إنستاباي / تحويل بنكي</option>
          <option value="تقسيط بنكي">تقسيط بنكي</option>
        </select>
      </form>
    `;

    const waLines = validItems.map((i) => `- ${i.product.name} × ${i.qty} = ${formatEGP(i.product.price * i.qty)}`).join('\n');
    const waMsg = encodeURIComponent(`طلب جديد من دبي فون ستور:\n${waLines}\nالإجمالي: ${formatEGP(total)}`);

    footer.innerHTML = `
      <div class="summary-line"><span>المجموع الفرعي</span><strong>${formatEGP(subtotal)}</strong></div>
      <div class="summary-line"><span>التوصيل</span><strong>${shipping === 0 ? 'مجاني' : formatEGP(shipping)}</strong></div>
      <div class="summary-total"><span>الإجمالي</span><span>${formatEGP(total)}</span></div>
      <div style="display:flex;gap:8px;">
        <button class="btn btn-primary" style="flex:1;" id="submitOrderBtn">تأكيد الطلب</button>
        <a class="btn btn-whatsapp" href="https://wa.me/${STORE_WHATSAPP}?text=${waMsg}" target="_blank" rel="noopener">واتساب</a>
      </div>
    `;

    document.getElementById('submitOrderBtn')?.addEventListener('click', () => {
      const form = document.getElementById('checkoutForm');
      if (!form.reportValidity()) return;
      const order = {
        id: 'DP-' + Math.floor(10000 + Math.random() * 90000),
        customer: document.getElementById('coName').value.trim(),
        phone: document.getElementById('coPhone').value.trim(),
        city: document.getElementById('coCity').value,
        address: document.getElementById('coAddress').value.trim(),
        payment: document.getElementById('coPayment').value,
        items: validItems.map((i) => ({ name: i.product.name, qty: i.qty, price: i.product.price })),
        total,
        createdAt: new Date().toLocaleString('ar-EG'),
      };
      state.orders.unshift(order);
      state.cart = [];
      saveState();
      updateCartBadge();

      body.innerHTML = `
        <div class="empty-state">
          <div style="width:54px;height:54px;border-radius:999px;background:var(--success-soft);color:var(--success);display:grid;place-items:center;margin:0 auto 12px;font-size:26px;">✓</div>
          <strong>تم استلام طلبك بنجاح!</strong>
          <p>رقم الطلب: <strong>${escapeHtml(order.id)}</strong></p>
          <p>هنتواصل معاك على رقم ${escapeHtml(order.phone)} لتأكيد التوصيل في ${escapeHtml(order.city)}.</p>
        </div>
      `;
      footer.innerHTML = `<button class="btn btn-primary" style="width:100%;" data-close="cartDrawer">العودة للمتجر</button>`;
      showToast(`تم تسجيل الطلب ${order.id}`);
    });
  }

  function updateTradeInEstimate() {
    const brand = document.getElementById('tiBrand').value;
    const storage = Number(document.getElementById('tiStorage').value);
    const cond = document.getElementById('tiCondition').value;
    const battery = Number(document.getElementById('tiBattery').value) || 85;
    const box = document.getElementById('tiBox').value;
    const model = document.getElementById('tiModel').value.trim() || 'الجهاز';

    let base = { Apple: 18000, Samsung: 14000, Xiaomi: 7500, Oppo: 6800, Other: 5500 }[brand] || 7000;
    if (storage >= 256) base *= 1.18;
    if (storage >= 512) base *= 1.2;
    if (storage >= 1024) base *= 1.15;

    const condMult = { like_new: 1.12, good: 0.98, fair: 0.78, needs_repair: 0.5 }[cond] || 0.9;
    base *= condMult;

    if (battery >= 90) base *= 1.06;
    else if (battery < 80) base *= 0.9;

    if (box === 'full') base += 1200;
    else if (box === 'box') base += 500;

    const low = Math.round(base / 500) * 500;
    const high = low + 3000;
    const estText = `${low.toLocaleString('en-US')} - ${high.toLocaleString('en-US')} ج.م`;
    document.getElementById('tiEstimateText').textContent = estText;

    const msg = encodeURIComponent(
      `طلب تقييم/استبدال من دبي فون ستور:\nالماركة: ${brand}\nالموديل: ${model}\nالمساحة: ${storage}GB\nالبطارية: ${battery}%\nالتسعيرة المبدئية: ${estText}`
    );
    document.getElementById('tiWhatsAppLink').href = `https://wa.me/${STORE_WHATSAPP}?text=${msg}`;
  }

  function renderAdmin() {
    const newCount = state.products.filter((p) => p.category === 'new').length;
    const usedCount = state.products.filter((p) => p.category === 'used').length;
    const accCount = state.products.filter((p) => p.category === 'accessories').length;
    const totalSales = state.orders.reduce((sum, o) => sum + (o.total || 0), 0);

    document.getElementById('adminStats').innerHTML = `
      <div class="stat-card"><span>إجمالي المنتجات</span><strong>${state.products.length}</strong></div>
      <div class="stat-card"><span>جديد / مستعمل / إكسسوار</span><strong style="font-size:17px;">${newCount} / ${usedCount} / ${accCount}</strong></div>
      <div class="stat-card"><span>الطلبات المسجلة</span><strong>${state.orders.length}</strong></div>
      <div class="stat-card"><span>إجمالي قيمة الطلبات</span><strong style="font-size:17px;">${formatEGP(totalSales)}</strong></div>
    `;

    document.getElementById('adminProductsBody').innerHTML = state.products
      .map(
        (p) => `
      <tr>
        <td>
          <div style="display:flex;align-items:center;gap:10px;">
            <img class="thumb-sm" src="${getImageSrc(p.image)}" alt="" />
            <div>
              <strong style="display:block;font-size:13px;">${escapeHtml(p.name)}</strong>
              <span style="font-size:11.5px;color:var(--text-muted);">${escapeHtml(p.brand)}</span>
            </div>
          </div>
        </td>
        <td>${escapeHtml(CATEGORY_LABELS[p.category])}</td>
        <td style="font-weight:700;font-variant-numeric:tabular-nums;">${formatEGP(p.price)}</td>
        <td><button class="btn btn-danger btn-sm" data-del-product="${escapeHtml(p.id)}">حذف</button></td>
      </tr>
    `
      )
      .join('');

    const ordersWrap = document.getElementById('adminOrdersWrap');
    const items = [
      ...state.orders.map((o) => `
        <div class="order-card">
          <div class="order-card-head">
            <strong>طلب شراء #${escapeHtml(o.id)} — ${escapeHtml(o.customer)}</strong>
            <span class="meta-pill" style="background:var(--success-soft);color:var(--success);">${formatEGP(o.total)}</span>
          </div>
          <div style="font-size:12.5px;color:var(--text-muted);">
            ${escapeHtml(o.phone)} • ${escapeHtml(o.city)} • ${escapeHtml(o.payment)} • ${escapeHtml(o.createdAt)}
          </div>
          <div style="font-size:12.5px;margin-top:6px;">
            ${(o.items || []).map((it) => `${escapeHtml(it.name)} × ${it.qty}`).join(' ، ')}
          </div>
        </div>
      `),
      ...state.tradeIns.map((t) => `
        <div class="order-card">
          <div class="order-card-head">
            <strong>طلب ${t.type === 'sell' ? 'بيع' : 'استبدال'} — ${escapeHtml(t.brand)} ${escapeHtml(t.model)}</strong>
            <span class="meta-pill" style="background:var(--accent-soft);color:var(--accent);">${escapeHtml(t.estimate)}</span>
          </div>
          <div style="font-size:12.5px;color:var(--text-muted);">
            ${escapeHtml(t.phone)} • ${escapeHtml(t.storage)}GB • بطارية ${escapeHtml(t.battery)}% • ${escapeHtml(t.createdAt)}
          </div>
        </div>
      `),
    ];

    ordersWrap.innerHTML = items.length
      ? items.join('')
      : '<div class="empty-state" style="padding:24px;"><strong>لا توجد طلبات حتى الآن</strong><p>أي طلب شراء أو طلب استبدال هيظهر هنا مباشرة.</p></div>';
  }

  function initEvents() {
    document.getElementById('brandHome')?.addEventListener('click', (e) => {
      e.preventDefault();
      switchView('store');
    });

    document.querySelectorAll('[data-view]').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    document.getElementById('themeToggle')?.addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });

    document.getElementById('openCartBtn')?.addEventListener('click', openCart);

    document.getElementById('heroShopBtn')?.addEventListener('click', () => {
      document.getElementById('catalogSection')?.scrollIntoView({ behavior: 'smooth' });
    });
    document.getElementById('heroUsedBtn')?.addEventListener('click', () => {
      activeCategory = 'used';
      document.querySelectorAll('[data-cat]').forEach((c) => c.classList.toggle('active', c.dataset.cat === 'used'));
      renderCatalog();
      document.getElementById('catalogSection')?.scrollIntoView({ behavior: 'smooth' });
    });
    document.getElementById('heroTradeBtn')?.addEventListener('click', () => switchView('tradein'));

    document.getElementById('searchInput')?.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderCatalog();
    });
    document.getElementById('brandFilter')?.addEventListener('change', (e) => {
      activeBrand = e.target.value;
      renderCatalog();
    });
    document.getElementById('sortSelect')?.addEventListener('change', (e) => {
      sortMode = e.target.value;
      renderCatalog();
    });
    document.getElementById('clearFiltersBtn')?.addEventListener('click', () => {
      activeCategory = 'all';
      activeBrand = 'all';
      searchQuery = '';
      document.getElementById('searchInput').value = '';
      document.querySelectorAll('[data-cat]').forEach((c) => c.classList.toggle('active', c.dataset.cat === 'all'));
      renderCatalog();
    });

    document.querySelectorAll('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.cat;
        document.querySelectorAll('[data-cat]').forEach((c) => c.classList.toggle('active', c === btn));
        renderCatalog();
      });
    });

    // Global delegated clicks
    document.addEventListener('click', (e) => {
      const closeTarget = e.target.closest('[data-close]');
      if (closeTarget) {
        closeModal(closeTarget.dataset.close);
        return;
      }
      if (e.target.classList.contains('overlay')) {
        e.target.classList.remove('open');
        return;
      }

      const favBtn = e.target.closest('[data-fav]');
      if (favBtn) {
        e.stopPropagation();
        toggleFavorite(favBtn.dataset.fav);
        return;
      }

      const addBtn = e.target.closest('[data-add]');
      if (addBtn) {
        addToCart(addBtn.dataset.add);
        return;
      }

      const detailBtn = e.target.closest('[data-detail]');
      if (detailBtn) {
        openDetail(detailBtn.dataset.detail);
        return;
      }

      const incBtn = e.target.closest('[data-qty-inc]');
      if (incBtn) {
        const item = state.cart.find((c) => c.id === incBtn.dataset.qtyInc);
        if (item) item.qty += 1;
        saveState();
        updateCartBadge();
        renderCart();
        return;
      }

      const decBtn = e.target.closest('[data-qty-dec]');
      if (decBtn) {
        const idx = state.cart.findIndex((c) => c.id === decBtn.dataset.qtyDec);
        if (idx >= 0) {
          state.cart[idx].qty -= 1;
          if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
        }
        saveState();
        updateCartBadge();
        renderCart();
        return;
      }

      const remBtn = e.target.closest('[data-remove-cart]');
      if (remBtn) {
        state.cart = state.cart.filter((c) => c.id !== remBtn.dataset.removeCart);
        saveState();
        updateCartBadge();
        renderCart();
        return;
      }

      const delProd = e.target.closest('[data-del-product]');
      if (delProd) {
        state.products = state.products.filter((p) => p.id !== delProd.dataset.delProduct);
        state.cart = state.cart.filter((c) => c.id !== delProd.dataset.delProduct);
        saveState();
        updateCartBadge();
        renderCatalog();
        renderAdmin();
        showToast('تم حذف المنتج');
      }
    });

    // Trade-in estimator
    ['tiBrand', 'tiModel', 'tiStorage', 'tiCondition', 'tiBattery', 'tiBox', 'tiType'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', updateTradeInEstimate);
      document.getElementById(id)?.addEventListener('change', updateTradeInEstimate);
    });

    document.getElementById('tradeInForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      updateTradeInEstimate();
      const entry = {
        id: 'TI-' + Math.floor(1000 + Math.random() * 9000),
        brand: document.getElementById('tiBrand').value,
        model: document.getElementById('tiModel').value.trim(),
        storage: document.getElementById('tiStorage').value,
        condition: document.getElementById('tiCondition').value,
        battery: document.getElementById('tiBattery').value,
        type: document.getElementById('tiType').value,
        phone: document.getElementById('tiPhone').value.trim(),
        estimate: document.getElementById('tiEstimateText').textContent,
        createdAt: new Date().toLocaleString('ar-EG'),
      };
      state.tradeIns.unshift(entry);
      saveState();
      e.target.reset();
      updateTradeInEstimate();
      showToast('تم إرسال طلب التقييم بنجاح!');
    });

    // Admin add product
    document.getElementById('npCategory')?.addEventListener('change', (e) => {
      const isUsed = e.target.value === 'used';
      document.getElementById('npBatteryWrap').style.display = isUsed ? 'flex' : 'none';
      document.getElementById('npGradeWrap').style.display = isUsed ? 'flex' : 'none';
    });

    document.getElementById('addProductForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const cat = document.getElementById('npCategory').value;
      const newProd = {
        id: 'p-' + Date.now(),
        name: document.getElementById('npName').value.trim(),
        brand: document.getElementById('npBrand').value.trim(),
        category: cat,
        price: Number(document.getElementById('npPrice').value),
        oldPrice: null,
        storage: document.getElementById('npStorage').value.trim(),
        color: document.getElementById('npColor').value.trim(),
        warranty: document.getElementById('npWarranty').value.trim() || (cat === 'used' ? 'ضمان 3 شهور' : 'ضمان سنة'),
        image: document.getElementById('npImage').value,
        description: document.getElementById('npDesc').value.trim(),
        featured: 95,
        createdAt: Date.now(),
      };
      if (cat === 'used') {
        newProd.battery = Number(document.getElementById('npBattery').value) || 90;
        newProd.grade = document.getElementById('npGrade').value;
        newProd.checks = ['مفحوص بالكامل من دبي فون', 'الشاشة أصلية', 'الصوت والكاميرات ممتاز', 'ضمان استبدال'];
      }
      state.products.unshift(newProd);
      saveState();
      e.target.reset();
      document.getElementById('npBatteryWrap').style.display = 'none';
      document.getElementById('npGradeWrap').style.display = 'none';
      renderCatalog();
      renderAdmin();
      showToast('تم إضافة المنتج للمتجر!');
    });

    document.getElementById('resetDemoBtn')?.addEventListener('click', () => {
      state.products = [...DEFAULT_PRODUCTS];
      state.orders = [];
      state.tradeIns = [];
      state.cart = [];
      state.favorites = [];
      saveState();
      updateCartBadge();
      renderCatalog();
      renderAdmin();
      showToast('تمت إعادة البيانات الافتراضية');
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal('detailModal');
        closeModal('cartDrawer');
      }
    });
  }

  // Register Service Worker if supported
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  applyTheme(state.theme);
  updateCartBadge();
  renderCatalog();
  updateTradeInEstimate();
  initEvents();
})();
