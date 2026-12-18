(function(){
  "use strict";

  /* ---- Init language ---- */
  const lang = faGetLang();
  document.documentElement.lang = lang;
  document.documentElement.dir = FA_DICT[lang].dir;

  document.addEventListener("DOMContentLoaded", function(){
    faApplyDict(lang);
    document.querySelectorAll("[data-lang-btn]").forEach(b=>{
      b.setAttribute("aria-pressed", b.getAttribute("data-lang-btn") === lang ? "true" : "false");
      b.addEventListener("click", ()=> faSetLang(b.getAttribute("data-lang-btn")));
    });

    initNav();
    initMobileMenu();
    initReveals();
    initCatalogue();
    initCategoryGrid();
    initAddressSwitcher();
    initGalleryLightbox();
    initLangSwitcher();
    initHeroParallax();
  });

  /* ---- Keep keyboard focus inside an open dialog, and return focus on close. ---- */
  function trapFocus(container, e){
    if(e.key !== "Tab") return;
    const nodes = Array.from(container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])'))
      .filter(el=> el.getClientRects().length > 0);
    if(!nodes.length) return;
    const first = nodes[0], last = nodes[nodes.length - 1];
    if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
    else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
  }

  /* ---- Hero parallax. A short drift on the arch photo, skipped for
     reduced-motion users and when the hero is off screen. ---- */
  function initHeroParallax(){
    const hero = document.querySelector(".hero");
    const photo = document.querySelector(".hero-photo");
    if(!hero || !photo) return;
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ticking = false;
    function update(){
      const rect = hero.getBoundingClientRect();
      if(rect.bottom > 0 && rect.top < window.innerHeight){
        const y = Math.max(0, -rect.top);
        photo.style.transform = `translate3d(0, ${y * 0.06}px, 0) scale(1.08)`;
      }
      ticking = false;
    }
    window.addEventListener("scroll", ()=>{
      if(!ticking){ requestAnimationFrame(update); ticking = true; }
    }, { passive:true });
    update();
  }

  function initLangSwitcher(){
    const switchers = document.querySelectorAll("[data-lang-switcher]");
    if(!switchers.length) return;

    function closeAll(except){
      switchers.forEach(s=>{
        if(s === except) return;
        s.setAttribute("data-open", "false");
        const trigger = s.querySelector("[data-lang-trigger]");
        if(trigger) trigger.setAttribute("aria-expanded", "false");
      });
    }

    switchers.forEach(s=>{
      const trigger = s.querySelector("[data-lang-trigger]");
      const menu = s.querySelector("[data-lang-menu]");
      if(!trigger || !menu) return;

      trigger.addEventListener("click", (e)=>{
        e.stopPropagation();
        const isOpen = s.getAttribute("data-open") === "true";
        closeAll(s);
        s.setAttribute("data-open", isOpen ? "false" : "true");
        trigger.setAttribute("aria-expanded", isOpen ? "false" : "true");
        if(!isOpen){
          const active = menu.querySelector('[aria-pressed="true"]') || menu.querySelector("[data-lang-btn]");
          if(active) active.focus();
        }
      });

      menu.addEventListener("keydown", (e)=>{
        if(e.key === "Escape"){
          s.setAttribute("data-open", "false");
          trigger.setAttribute("aria-expanded", "false");
          trigger.focus();
        }
      });

      menu.querySelectorAll("[data-lang-btn]").forEach(opt=>{
        opt.addEventListener("click", ()=>{
          s.setAttribute("data-open", "false");
          trigger.setAttribute("aria-expanded", "false");
          trigger.focus();
        });
      });
    });

    document.addEventListener("click", ()=> closeAll(null));
    document.addEventListener("keydown", (e)=>{ if(e.key === "Escape") closeAll(null); });
  }

  function initNav(){
    const nav = document.querySelector(".nav");
    if(!nav) return;
    const hasDarkTop = document.querySelector(".hero, .page-header");
    if(hasDarkTop) nav.classList.add("on-hero");

    function update(){
      if(window.scrollY > 60){
        nav.classList.add("solid");
      } else {
        nav.classList.remove("solid");
      }
    }
    update();
    window.addEventListener("scroll", update, { passive:true });
  }

  function initMobileMenu(){
    const openBtn = document.querySelector("[data-menu-open]");
    const closeBtn = document.querySelector("[data-menu-close]");
    const menu = document.querySelector(".mobile-menu");
    if(!openBtn || !menu) return;
    menu.setAttribute("aria-hidden", "true");
    openBtn.addEventListener("click", ()=>{
      menu.classList.add("open");
      menu.setAttribute("aria-hidden", "false");
      openBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      const firstLink = menu.querySelector("nav a");
      if(firstLink) firstLink.focus();
    });
    closeBtn.addEventListener("click", closeMenu);
    menu.querySelectorAll("a").forEach(a=>a.addEventListener("click", closeMenu));
    menu.addEventListener("keydown", (e)=> trapFocus(menu, e));
    document.addEventListener("keydown", (e)=>{
      if(e.key === "Escape" && menu.classList.contains("open")) closeMenu();
    });
    function closeMenu(){
      menu.classList.remove("open");
      menu.setAttribute("aria-hidden", "true");
      openBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      openBtn.focus();
    }
  }

  let revealObserver = null;
  function initReveals(){
    const items = document.querySelectorAll(".reveal:not([data-reveal-ready])");
    if(!items.length) return;
    if(!("IntersectionObserver" in window)){
      items.forEach(el=>{ el.classList.add("in"); el.setAttribute("data-reveal-ready", ""); });
      return;
    }
    if(!revealObserver){
      revealObserver = new IntersectionObserver((entries)=>{
        entries.forEach(entry=>{
          if(entry.isIntersecting){
            entry.target.classList.add("in");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold:.14, rootMargin:"0px 0px -40px 0px" });
    }
    items.forEach(el=>{ el.setAttribute("data-reveal-ready", ""); revealObserver.observe(el); });
  }

  /* ---- Category tiles (home + catalogue quick nav) ---- */
  function initCategoryGrid(){
    const grid = document.querySelector("[data-cat-grid]");
    if(!grid) return;
    const lang = document.documentElement.lang;
    grid.innerHTML = LORIST_CATEGORIES.map((c,i)=>{
      const count = LORIST_PRODUCTS.filter(p=>p.cat===c.slug).length;
      const cover = LORIST_PRODUCTS.find(p=>p.cat===c.slug) || LORIST_PRODUCTS[0];
      const label = lang === "ar" ? c.ar : c.fr;
      const creationWord = lang === "ar" ? "منتج" : (count === 1 ? "création" : "créations");
      return `<a class="cat-tile reveal" style="--i:${i%6}" href="${LORIST_BASE}pages/catalogue.html#${c.slug}" data-cat-link="${c.slug}">
        <span class="cat-tile-img"><img src="${cover.img}" alt="${label}" loading="lazy" width="300" height="300"></span>
        <span class="cat-tile-name">${label}</span>
        <span class="cat-tile-count">${count} ${creationWord}</span>
      </a>`;
    }).join("");
    initReveals();
  }

  /* ---- Catalogue rendering (used on index preview + full catalogue page) ---- */
  function initCatalogue(){
    const ledgerEls = document.querySelectorAll("[data-ledger]");
    if(!ledgerEls.length) return;

    ledgerEls.forEach(ledgerEl=>{
      const mode = ledgerEl.getAttribute("data-ledger"); // "preview" | "full"
      const limit = mode === "preview" ? 8 : Infinity;

      function render(activeCat){
        const lang = document.documentElement.lang;
        const dict = FA_DICT[lang];
        let items = LORIST_PRODUCTS;
        if(activeCat && activeCat !== "all"){
          items = items.filter(p=>p.cat === activeCat);
        }
        items = items.slice(0, limit);
        ledgerEl.innerHTML = items.map((p, i)=>{
          const priceLabel = lang === "ar" ? (p.price + " د.م.") : (p.price + " MAD");
          const cat = LORIST_CATEGORIES.find(c=>c.slug === p.cat);
          const catLabel = cat ? (lang === "ar" ? cat.ar : cat.fr) : "";
          return `<article class="product-card reveal${p.out ? ' is-out' : ''}" style="--i:${i%8}">
            <div class="product-media">
              <img src="${p.img}" alt="${p.name}" loading="lazy" width="480" height="480">
              ${p.out ? `<span class="badge-out">${dict.catPage.soldOut}</span>` : ""}
            </div>
            <div class="product-body">
              <span class="product-cat">${catLabel}</span>
              <h4>${p.name}</h4>
              ${p.out
                ? `<span class="product-price product-price-out">${dict.catPage.soldOut}</span>`
                : `<span class="product-price">${priceLabel}</span>`}
              ${p.out
                ? ""
                : `<a class="btn btn-primary btn-sm product-cta" href="https://wa.me/212666655233?text=${encodeURIComponent((lang==='ar'?'مرحبا، أرغب في طلب: ':'Bonjour, je souhaite commander : ') + p.name)}" target="_blank" rel="noopener">${dict.catPage.cta}</a>`}
            </div>
          </article>`;
        }).join("");
        initReveals();
      }

      // Tabs (only present on full catalogue page)
      const tabsWrap = document.querySelector("[data-cat-tabs]");
      if(tabsWrap && mode === "full"){
        const dict = FA_DICT[document.documentElement.lang];
        function catFromHash(){
          const hashCat = window.location.hash ? window.location.hash.slice(1) : null;
          return LORIST_CATEGORIES.some(c=>c.slug===hashCat) ? hashCat : "all";
        }
        function selectTab(cat, scrollIntoView){
          tabsWrap.querySelectorAll(".cat-tab").forEach(btn=>{
            const on = btn.getAttribute("data-cat") === cat;
            btn.setAttribute("aria-selected", on ? "true" : "false");
            btn.setAttribute("tabindex", on ? "0" : "-1");
          });
          render(cat);
          if(scrollIntoView) tabsWrap.scrollIntoView({ behavior:"smooth", block:"start" });
        }
        const initial = catFromHash();
        tabsWrap.innerHTML = `<button type="button" class="cat-tab" role="tab" data-cat="all" aria-selected="${initial==='all'}">${dict.catPage.all}</button>` +
          LORIST_CATEGORIES.map((c)=>{
            const label = document.documentElement.lang === "ar" ? c.ar : c.fr;
            return `<button type="button" class="cat-tab" role="tab" data-cat="${c.slug}" aria-selected="${initial===c.slug}">${label}</button>`;
          }).join("");
        tabsWrap.querySelectorAll(".cat-tab").forEach(btn=>{
          btn.addEventListener("click", ()=>{
            const cat = btn.getAttribute("data-cat");
            history.replaceState(null, "", cat === "all" ? window.location.pathname : "#"+cat);
            selectTab(cat, true);
          });
        });
        // Category tiles and footer links point to catalogue.html#slug —
        // follow hash changes on the same page so the filter actually applies.
        window.addEventListener("hashchange", ()=> selectTab(catFromHash(), false));
        selectTab(initial, false);
      } else {
        render("all");
      }

      // Re-render on language change
      window.faOnLangChangeCatalogue = function(){
        if(tabsWrap && mode === "full"){
          const active = tabsWrap.querySelector('[aria-selected="true"]');
          const dict = FA_DICT[document.documentElement.lang];
          tabsWrap.querySelectorAll(".cat-tab").forEach(btn=>{
            const c = btn.getAttribute("data-cat");
            btn.textContent = c === "all" ? dict.catPage.all : (document.documentElement.lang === "ar"
              ? LORIST_CATEGORIES.find(x=>x.slug===c).ar
              : LORIST_CATEGORIES.find(x=>x.slug===c).fr);
          });
          render(active ? active.getAttribute("data-cat") : "all");
        } else {
          render("all");
        }
      };
    });
  }

  /* ---- Simple lightbox for the real-photo gallery ---- */
  function initGalleryLightbox(){
    const items = document.querySelectorAll("[data-gallery-item]");
    if(!items.length) return;
    const overlay = document.createElement("div");
    overlay.className = "lightbox";
    overlay.innerHTML = `<button class="lightbox-close" aria-label="Fermer">&times;</button><img alt="">`;
    document.body.appendChild(overlay);
    const img = overlay.querySelector("img");
    items.forEach(el=>{
      el.addEventListener("click", ()=>{
        img.src = el.getAttribute("data-gallery-item");
        img.alt = el.getAttribute("alt") || "";
        overlay.classList.add("open");
        document.body.style.overflow = "hidden";
      });
    });
    function close(){
      overlay.classList.remove("open");
      document.body.style.overflow = "";
    }
    overlay.addEventListener("click", (e)=>{ if(e.target === overlay) close(); });
    overlay.querySelector(".lightbox-close").addEventListener("click", close);
    document.addEventListener("keydown", (e)=>{ if(e.key === "Escape") close(); });
  }

  /* ---- Address / delivery-zone switcher ---- */
  function initAddressSwitcher(){
    const openBtns = document.querySelectorAll("[data-address-open]");
    const modal = document.querySelector("[data-address-modal]");
    if(!openBtns.length || !modal) return;

    const closeBtn = modal.querySelector("[data-address-close]");
    const form = modal.querySelector("[data-address-form]");
    const input = modal.querySelector("[data-address-input]");
    const zonesWrap = modal.querySelector("[data-address-zones]");
    const savedLabel = document.querySelectorAll("[data-address-current]");
    const toast = modal.querySelector("[data-address-toast]");

    const STORAGE_KEY = "lorist_address";
    function getSaved(){ return localStorage.getItem(STORAGE_KEY) || "Gauthier, Casablanca"; }
    function setSaved(v){
      localStorage.setItem(STORAGE_KEY, v);
      savedLabel.forEach(el=> el.textContent = v);
    }
    setSaved(getSaved());

    zonesWrap.innerHTML = LORIST_ZONES.map(z=>`<button type="button" class="zone-chip" data-zone="${z}">${z}</button>`).join("");
    zonesWrap.querySelectorAll(".zone-chip").forEach(chip=>{
      chip.addEventListener("click", ()=>{
        input.value = chip.getAttribute("data-zone") + ", Casablanca";
      });
    });

    const panel = modal.querySelector(".address-panel");
    let lastFocus = null;
    function open(){
      lastFocus = document.activeElement;
      input.value = getSaved();
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      setTimeout(()=> input.focus(), 50);
    }
    function close(){
      if(!modal.classList.contains("open")) return;
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if(lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
    }

    openBtns.forEach(b=> b.addEventListener("click", open));
    modal.querySelectorAll("[data-address-close]").forEach(b=> b.addEventListener("click", close));
    modal.addEventListener("click", (e)=>{ if(e.target === modal) close(); });
    if(panel) panel.addEventListener("keydown", (e)=> trapFocus(modal, e));
    document.addEventListener("keydown", (e)=>{ if(e.key === "Escape" && modal.classList.contains("open")) close(); });

    form.addEventListener("submit", (e)=>{
      e.preventDefault();
      const val = input.value.trim();
      if(!val) return;
      setSaved(val);
      if(toast){
        toast.classList.add("show");
        setTimeout(()=> toast.classList.remove("show"), 2200);
      }
      setTimeout(close, 450);
    });
  }

  // hook catalogue + category-grid + address re-render into the global lang-change callback
  window.faOnLangChange = function(){
    if(typeof window.faOnLangChangeCatalogue === "function"){
      window.faOnLangChangeCatalogue();
    }
    initCategoryGrid();
  };

})();
