document.addEventListener("DOMContentLoaded", () => {
  const BRANDS_BY_TIER = {
    franchise: [
      { name: "Jean Müller", url: "https://alrebou.com/wp-content/uploads/2022/11/Jean_Muller-logo.png" },
      { name: "EFEN", url: "https://alrebou.com/wp-content/uploads/2022/11/efen-logo.png" },
      { name: "HAGER", url: "https://alrebou.com/wp-content/uploads/2022/11/HAGER.jpg" }
    ],
    authorized: [
      { name: "L&T", url: "https://alrebou.com/wp-content/uploads/2022/11/L-T.png" },
      { name: "ELMEX", url: "https://alrebou.com/wp-content/uploads/2022/11/ELMEX.png" },
      { name: "M-Control", url: "https://alrebou.com/wp-content/uploads/2022/11/m-control.png" },
      { name: "Calter", url: "https://alrebou.com/wp-content/uploads/2022/11/Calter.png" }
    ],
    resellers: [
      { name: "BANDEX", url: "https://alrebou.com/wp-content/uploads/2022/11/BANDEX.png" },
      { name: "Oriental Copper", url: "https://alrebou.com/wp-content/uploads/2022/11/ORINTAL-COPPER-LOGO.png" },
      { name: "HAVELLS", url: "https://alrebou.com/wp-content/uploads/2022/11/HAVELLS.png" },
      { name: "Broyce Control", url: "https://alrebou.com/wp-content/uploads/2022/11/BROYCE-CONTROL.png" },
      { name: "Lloyds", url: "https://alrebou.com/wp-content/uploads/2022/11/Lloyds.png" },
      { name: "Bartec", url: "https://alrebou.com/wp-content/uploads/2022/11/bartec.png" },
      { name: "Gewiss", url: "https://alrebou.com/wp-content/uploads/2022/11/gewiss.png" },
      { name: "Jason", url: "https://alrebou.com/wp-content/uploads/2022/11/jason.png" },
      { name: "Kedbroke", url: "https://alrebou.com/wp-content/uploads/2022/11/kedbroke.png" },
      { name: "Salzer", url: "https://alrebou.com/wp-content/uploads/2022/11/Salzer.png" },
      { name: "Top Cable", url: "https://alrebou.com/wp-content/uploads/2022/11/Top-Cable.png" },
      { name: "LS", url: "https://alrebou.com/wp-content/uploads/2022/11/LS.png" },
      { name: "Fandis", url: "https://alrebou.com/wp-content/uploads/2022/11/fandis.png" },
      { name: "Intact Control", url: "https://alrebou.com/wp-content/uploads/2022/11/Intact-control.png" },
      { name: "Perry", url: "https://alrebou.com/wp-content/uploads/2022/11/Perry.png" },
      { name: "Pollmann", url: "https://alrebou.com/wp-content/uploads/2022/11/pollmann.png" }
    ]
  };

  const CERTIFICATES_BY_CATEGORY = [
    {
      key: "iso",
      title: "ISO Certificates",
      items: [
        { title: "ISO 9001:2015 Certificate", url: "https://alrebou.com/wp-content/uploads/2022/11/AlRebou-ISO-9001-2015.jpg" },
        { title: "ISO 14001:2015 Certificate", url: "https://alrebou.com/wp-content/uploads/2022/11/AlRebou-ISO-14001-2015.jpg" },
        { title: "ISO 45001:2018 Certificate", url: "https://alrebou.com/wp-content/uploads/2022/11/AlRebou-ISO-45001-2018.jpg" }
      ]
    },
    {
      key: "asta-diamond",
      title: "ASTA Diamond Licensed Factory",
      items: [
        { title: "ASTA Diamond Licensed Factory #1430", url: "https://alrebou.com/wp-content/uploads/2022/11/ASTA-Diamond-Licensed-Factory-1430-Issue-1-AL-REBOU-764x1024.jpg" },
        { title: "ASTA Diamond Licensed Factory #1431", url: "https://alrebou.com/wp-content/uploads/2022/11/ASTA-Diamond-Licensed-Factory-1431-Issue-1-AL-REBOU-764x1024.jpg" }
      ]
    },
    {
      key: "asta-type",
      title: "ASTA Type Test Certificates",
      items: [
        { title: "ASTA Verification Test 2500A", url: "https://alrebou.com/wp-content/uploads/2022/11/ASTA-Certificate-of-Varification-Test-2500A.jpg" },
        { title: "ASTA Verification Test 1600A", url: "https://alrebou.com/wp-content/uploads/2022/11/ASTA-Certificate-of-Varification-Test-1600A.jpg" },
        { title: "ASTA Verification Test 800A", url: "https://alrebou.com/wp-content/uploads/2022/11/ASTA-Certificate-of-Varification-Test-800A.jpg" },
        { title: "ASTA Verification Test 800A (Sheet 2)", url: "https://alrebou.com/wp-content/uploads/2022/11/ASTA-Certificate-of-Varification-Test-800A-1.jpg" },
        { title: "ASTA Verification Test 400A", url: "https://alrebou.com/wp-content/uploads/2022/11/ASTA-Certificate-of-Varification-Test-400A.jpg" },
        { title: "ASTA Verification Test 400A (Sheet 2)", url: "https://alrebou.com/wp-content/uploads/2022/11/ASTA-Certificate-of-Varification-Test-400A-1.jpg" },
        { title: "ASTA Verification Test 250A", url: "https://alrebou.com/wp-content/uploads/2022/11/ASTA-Certificate-of-Varification-Test-250A.jpg" },
        { title: "400A ASTA Type Certificate (001084)", url: "https://alrebou.com/wp-content/uploads/2022/11/400A-ASTA-TYPE-001084-issue-1-20-01-2022.jpg" },
        { title: "800A ASTA Type Certificate (0001083)", url: "https://alrebou.com/wp-content/uploads/2022/11/800A-ASTA-TYPE-0001083-issue-1-20-01-2022.jpg" }
      ]
    },
    {
      key: "dekra",
      title: "DEKRA Certificates",
      items: [
        { title: "DEKRA Test Certificate 1600A 5-Way Feeder Pillar", url: "https://alrebou.com/wp-content/uploads/2022/11/DEKRA-Test-Certificate-1600-5way-Feeder-Pillar.jpg" },
        { title: "DEKRA Test Certificate 400A 6-Way Mini Feeder Pillar", url: "https://alrebou.com/wp-content/uploads/2022/11/DEKRA-Test-Certificate-400A-6Way-Mini-Feeder-Pillar.jpg" },
        { title: "DEKRA Test Certificate 1600A 8-Way Feeder Pillar", url: "https://alrebou.com/wp-content/uploads/2022/11/DEKRA-Test-Certificate-1600-8way-Feeder-Pillar.jpg" },
        { title: "DEKRA Test Certificate 1600A 8-Way Feeder Pillar (Sheet 2)", url: "https://alrebou.com/wp-content/uploads/2022/11/DEKRA-Test-Certificate-1600-8way-Feeder-Pillar-1.jpg" },
        { title: "DEKRA Test Certificate 800A 6-Way Feeder Pillar", url: "https://alrebou.com/wp-content/uploads/2022/11/DEKRA-Test-Certificate-800A-6way-Feeder-Pillar.jpg" },
        { title: "DEKRA Test Certificate 800A 6-Way Feeder Pillar (Sheet 2)", url: "https://alrebou.com/wp-content/uploads/2022/11/DEKRA-Test-Certificate-800A-6way-Feeder-Pillar-1.jpg" },
        { title: "DEKRA Test Certificate 400A 6-Way Mini Feeder Pillar (Sheet 2)", url: "https://alrebou.com/wp-content/uploads/2022/11/DEKRA-Test-Certificate-400A-6Way-Mini-Feeder-Pillar-1.jpg" }
      ]
    },
    {
      key: "kema",
      title: "KEMA Quality Certificates",
      items: [
        { title: "KEMA Quality Certificate 1600A 8-Way Feeder Pillar", url: "https://alrebou.com/wp-content/uploads/2022/11/KEMA-Quality-Certificates-1600A-8-Way-Feeder-Pillar.jpg" },
        { title: "KEMA Quality Certificate 800A 6-Way Feeder Pillar", url: "https://alrebou.com/wp-content/uploads/2022/11/KEMA-Quality-Certificates-800A-6-Way-Feeder-Pillar.jpg" },
        { title: "KEMA Quality Certificate 400A 6-Way Mini Feeder Pillar", url: "https://alrebou.com/wp-content/uploads/2022/11/KEMA-Quality-Certificates-400A-6-Way-Mini-Feeder-Pillar.jpg" }
      ]
    },
    {
      key: "calibration",
      title: "Calibration Certificates",
      items: [1, 2, 3, 4, 5, 6, 7].map((n) => ({
        title: `Calibration Certificate ${n}`,
        url: `https://alrebou.com/wp-content/uploads/2022/11/Calibration-Certificate-${n}.jpg`
      }))
    }
  ];

  function makeLocalSvgFallback(label, lightCard = true) {
    const bg = lightCard ? "%23FFFFFF" : "%23FBF7F0";
    const fg = "%230D223A";
    const safeText = encodeURIComponent(label.slice(0, 38));
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="480" viewBox="0 0 640 480"><rect width="640" height="480" fill="${bg}"/><rect x="24" y="24" width="592" height="432" fill="none" stroke="%23A87924" stroke-width="4"/><text x="320" y="248" text-anchor="middle" fill="${fg}" font-family="Arial, sans-serif" font-size="22" font-weight="bold">${safeText}</text></svg>`;
    return `data:image/svg+xml;utf8,${svg}`;
  }

  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("click", (e) => {
      if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  const readMoreBtn = document.getElementById("readMoreBtn");
  const aboutExpanded = document.getElementById("aboutExpanded");
  if (readMoreBtn && aboutExpanded) {
    readMoreBtn.addEventListener("click", () => {
      const isOpen = !aboutExpanded.hidden;
      aboutExpanded.hidden = isOpen;
      readMoreBtn.setAttribute("aria-expanded", String(!isOpen));
      readMoreBtn.textContent = isOpen ? "Read More" : "Read Less";
    });
  }

  function buildBrandCard(brand) {
    const card = document.createElement("div");
    card.className = "brand-card";
    card.title = brand.name;

    const img = document.createElement("img");
    img.alt = brand.name;
    img.addEventListener("error", () => img.classList.add("brand-missing"));
    img.src = brand.url;

    const label = document.createElement("span");
    label.className = "brand-text";
    label.textContent = brand.name;

    card.appendChild(img);
    card.appendChild(label);
    return card;
  }

  const allBrands = [
    ...BRANDS_BY_TIER.franchise,
    ...BRANDS_BY_TIER.authorized,
    ...BRANDS_BY_TIER.resellers
  ];
  const homeGroup1 = document.getElementById("homeBrandsGroup1");
  const homeGroup2 = document.getElementById("homeBrandsGroup2");
  if (homeGroup1 && homeGroup2) {
    allBrands.forEach((b) => {
      homeGroup1.appendChild(buildBrandCard(b));
      homeGroup2.appendChild(buildBrandCard(b));
    });
  }

  function populateBrandGrid(list, gridId) {
    const grid = document.getElementById(gridId);
    if (!grid) return;
    list.forEach((b) => {
      grid.appendChild(buildBrandCard(b));
    });
  }

  populateBrandGrid(BRANDS_BY_TIER.franchise, "franchiseGrid");
  populateBrandGrid(BRANDS_BY_TIER.authorized, "authorizedGrid");
  populateBrandGrid(BRANDS_BY_TIER.resellers, "resellersGrid");

  const catalogData = Array.isArray(window.CATALOG_CATEGORIES) ? window.CATALOG_CATEGORIES : [];

  function renderSingleCategory(panelEl, catKey) {
    if (!panelEl || !catalogData.length) return;
    const cat = catalogData.find((c) => c.key === catKey) || catalogData[0];

    panelEl.innerHTML = "";

    const header = document.createElement("div");
    header.className = "single-cat-header";

    const h3 = document.createElement("h3");
    h3.textContent = cat.title;

    const desc = document.createElement("p");
    desc.textContent = cat.description;

    header.appendChild(h3);
    header.appendChild(desc);

    const list = document.createElement("ul");
    list.className = "single-cat-products";
    cat.products.forEach((prodName) => {
      const li = document.createElement("li");
      li.textContent = prodName;
      list.appendChild(li);
    });

    const brandsBox = document.createElement("div");
    brandsBox.className = "brands-used-box";

    const bHeading = document.createElement("strong");
    bHeading.textContent = "BRANDS WE USE";

    const logosWrap = document.createElement("div");
    logosWrap.className = "category-brand-logos";

    cat.brands.forEach((br) => {
      const tile = document.createElement("div");
      tile.className = "cat-brand-tile";
      tile.title = br.name;

      const img = document.createElement("img");
      img.alt = br.name;
      img.addEventListener("error", () => img.classList.add("brand-missing"));
      img.src = br.logo;

      const fallbackText = document.createElement("span");
      fallbackText.className = "brand-text";
      fallbackText.textContent = br.name;

      tile.appendChild(img);
      tile.appendChild(fallbackText);
      logosWrap.appendChild(tile);
    });

    brandsBox.appendChild(bHeading);
    brandsBox.appendChild(logosWrap);

    panelEl.appendChild(header);
    panelEl.appendChild(list);
    panelEl.appendChild(brandsBox);
  }

  function wireCategoryTabs(tabsSelector, panelId) {
    const tabs = document.querySelectorAll(`${tabsSelector} .cat-tab-btn`);
    const panel = document.getElementById(panelId);
    if (!tabs.length || !panel) return;

    renderSingleCategory(panel, tabs[0].getAttribute("data-cat-key"));

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        renderSingleCategory(panel, tab.getAttribute("data-cat-key"));
      });
    });
  }

  wireCategoryTabs("#homeCategoryTabs", "singleCategoryPanel");
  wireCategoryTabs("#productsPageTabs", "fullProductsPanel");

  const certLightbox = document.getElementById("certLightbox");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxImg = document.getElementById("lightboxImg");
  const closeLightbox = document.getElementById("closeLightbox");
  const zoomInBtn = document.getElementById("zoomInBtn");
  const zoomOutBtn = document.getElementById("zoomOutBtn");
  const zoomResetBtn = document.getElementById("zoomResetBtn");
  const zoomLabel = document.getElementById("zoomLabel");

  let zoomScale = 1;

  function updateZoom() {
    if (lightboxImg) {
      lightboxImg.style.transform = `scale(${zoomScale})`;
    }
    if (zoomLabel) {
      zoomLabel.textContent = `${Math.round(zoomScale * 100)}%`;
    }
  }

  function openCertificateLightbox(title, src) {
    if (!certLightbox || !lightboxImg) return;
    zoomScale = 1.25;
    updateZoom();
    if (lightboxTitle) lightboxTitle.textContent = title || "Certificate";
    lightboxImg.onerror = () => {
      lightboxImg.src = makeLocalSvgFallback(title || "Certificate", true);
    };
    lightboxImg.src = src;
    certLightbox.hidden = false;
  }

  if (zoomInBtn) {
    zoomInBtn.addEventListener("click", () => {
      zoomScale = Math.min(3, zoomScale + 0.25);
      updateZoom();
    });
  }

  if (zoomOutBtn) {
    zoomOutBtn.addEventListener("click", () => {
      zoomScale = Math.max(0.5, zoomScale - 0.25);
      updateZoom();
    });
  }

  if (zoomResetBtn) {
    zoomResetBtn.addEventListener("click", () => {
      zoomScale = 1;
      updateZoom();
    });
  }

  if (closeLightbox && certLightbox) {
    closeLightbox.addEventListener("click", () => {
      certLightbox.hidden = true;
    });
    certLightbox.addEventListener("click", (e) => {
      if (e.target === certLightbox) certLightbox.hidden = true;
    });
  }

  const certContainer = document.getElementById("certificatesByCategory");
  const certFilterTabs = document.querySelectorAll("#certFilterTabs .tab-btn");

  if (certContainer) {
    CERTIFICATES_BY_CATEGORY.forEach((cat) => {
      const section = document.createElement("section");
      section.className = "cert-category-section";
      section.setAttribute("data-cert-cat", cat.key);

      const heading = document.createElement("h2");
      heading.className = "cert-category-title";
      heading.textContent = cat.title;
      section.appendChild(heading);

      const grid = document.createElement("div");
      grid.className = "cert-cards-grid";

      cat.items.forEach((item) => {
        const frame = document.createElement("article");
        frame.className = "golden-frame";

        const inner = document.createElement("div");
        inner.className = "golden-frame-inner";

        const imgWrap = document.createElement("div");
        imgWrap.className = "cert-img-wrap";

        const img = document.createElement("img");
        img.alt = item.title;
        img.src = item.url;
        img.addEventListener("error", () => {
          img.src = makeLocalSvgFallback(item.title, true);
        });

        imgWrap.appendChild(img);

        const metaBar = document.createElement("div");
        metaBar.className = "cert-meta-bar";

        const titleSpan = document.createElement("span");
        titleSpan.textContent = item.title;

        const zoomBtn = document.createElement("button");
        zoomBtn.type = "button";
        zoomBtn.className = "zoom-trigger-btn";
        zoomBtn.textContent = "Zoom In";
        zoomBtn.addEventListener("click", () => {
          openCertificateLightbox(item.title, img.currentSrc || item.url);
        });

        metaBar.appendChild(titleSpan);
        metaBar.appendChild(zoomBtn);

        inner.appendChild(imgWrap);
        inner.appendChild(metaBar);
        frame.appendChild(inner);
        grid.appendChild(frame);
      });

      section.appendChild(grid);
      certContainer.appendChild(section);
    });

    certFilterTabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        certFilterTabs.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const filterKey = btn.getAttribute("data-cert-filter") || "all";
        certContainer.querySelectorAll(".cert-category-section").forEach((sec) => {
          const secKey = sec.getAttribute("data-cert-cat");
          sec.hidden = !(filterKey === "all" || filterKey === secKey);
        });
      });
    });
  }

  const mainPhoto = document.getElementById("mainShowroomPhoto");
  const photoCounter = document.getElementById("photoCounter");
  const thumbsContainer = document.getElementById("showroomThumbs");
  const prevBtn = document.getElementById("prevPhoto");
  const nextBtn = document.getElementById("nextPhoto");
  const openGalleryBtn = document.getElementById("openShowroomGalleryBtn");
  const galleryModal = document.getElementById("showroomGalleryModal");
  const closeGalleryModal = document.getElementById("closeGalleryModal");
  const galleryModalGrid = document.getElementById("galleryModalGrid");
  const showroomFileInput = document.getElementById("showroomFileInput");

  const showroomPhotos = [
    { title: "Muscat Showroom View 1", src: "images/showroom-1.jpeg" },
    { title: "Muscat Showroom View 2", src: "images/showroom-2.jpeg" },
    { title: "Muscat Showroom View 3", src: "images/showroom-3.jpeg" },
    { title: "Muscat Showroom View 4", src: "images/showroom-4.jpeg" },
    { title: "Muscat Showroom View 5", src: "images/showroom-5.jpeg" }
  ];

  let currentSlide = 0;

  function renderShowroomViewer() {
    if (!mainPhoto || !showroomPhotos.length) return;
    currentSlide = ((currentSlide % showroomPhotos.length) + showroomPhotos.length) % showroomPhotos.length;
    const item = showroomPhotos[currentSlide];

    mainPhoto.onerror = () => {
      mainPhoto.src = makeLocalSvgFallback(item.title, false);
    };
    mainPhoto.src = item.src;

    if (photoCounter) {
      photoCounter.textContent = `${currentSlide + 1} / ${showroomPhotos.length}`;
    }

    if (thumbsContainer) {
      thumbsContainer.innerHTML = "";
      showroomPhotos.forEach((photo, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `thumb-btn${idx === currentSlide ? " active" : ""}`;
        btn.setAttribute("aria-label", photo.title);

        const tImg = document.createElement("img");
        tImg.alt = photo.title;
        tImg.onerror = () => {
          tImg.src = makeLocalSvgFallback(photo.title, false);
        };
        tImg.src = photo.src;

        btn.addEventListener("click", () => {
          currentSlide = idx;
          renderShowroomViewer();
        });

        btn.appendChild(tImg);
        thumbsContainer.appendChild(btn);
      });
    }
  }

  function renderGalleryModalGrid() {
    if (!galleryModalGrid) return;
    galleryModalGrid.innerHTML = "";
    showroomPhotos.forEach((photo, idx) => {
      const tile = document.createElement("div");
      tile.className = "gallery-tile";

      const img = document.createElement("img");
      img.alt = photo.title;
      img.onerror = () => {
        img.src = makeLocalSvgFallback(photo.title, false);
      };
      img.src = photo.src;

      tile.addEventListener("click", () => {
        currentSlide = idx;
        renderShowroomViewer();
        if (galleryModal) galleryModal.hidden = true;
      });

      tile.appendChild(img);
      galleryModalGrid.appendChild(tile);
    });
  }

  renderShowroomViewer();

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      currentSlide -= 1;
      renderShowroomViewer();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      currentSlide += 1;
      renderShowroomViewer();
    });
  }

  if (openGalleryBtn && galleryModal) {
    openGalleryBtn.addEventListener("click", () => {
      renderGalleryModalGrid();
      galleryModal.hidden = false;
    });
  }

  if (closeGalleryModal && galleryModal) {
    closeGalleryModal.addEventListener("click", () => {
      galleryModal.hidden = true;
    });
    galleryModal.addEventListener("click", (e) => {
      if (e.target === galleryModal) galleryModal.hidden = true;
    });
  }

  if (showroomFileInput) {
    showroomFileInput.addEventListener("change", (e) => {
      const files = Array.from(e.target.files || []);
      if (!files.length) return;
      files.forEach((file, i) => {
        showroomPhotos.push({
          title: file.name || `Showroom Photo ${showroomPhotos.length + i + 1}`,
          src: URL.createObjectURL(file)
        });
      });
      currentSlide = showroomPhotos.length - files.length;
      renderShowroomViewer();
      if (galleryModal && !galleryModal.hidden) {
        renderGalleryModalGrid();
      }
    });
  }

  const inquiryForm = document.getElementById("inquiryForm");
  const formStatus = document.getElementById("formStatus");
  if (inquiryForm && formStatus) {
    inquiryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameVal = document.getElementById("inqName")?.value.trim() || "Customer";
      formStatus.textContent = `Thank you, ${nameVal}. Your BOQ/inquiry has been recorded for our Muscat team.`;
      formStatus.hidden = false;
      inquiryForm.reset();
    });
  }
});