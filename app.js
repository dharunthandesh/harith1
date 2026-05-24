/* ─────────────────────────────────────────────────────────────────────────
   PRODUCT DATABASE (SEED DATA)
   ───────────────────────────────────────────────────────────────────────── */
const PRODUCTS = [{
    id: 1,
    name: "Flycobait (Propoxur 1% Fly Bait)",
    brand: "A SAJ AGRICARE PVT LTD",
    category: "chemicals",
    toxicity: "Blue Label",
    activeIngredient: "Propoxur 1% w/w",
    price: 850,
    featured: true,
    newArrival: false,
    offer: true,
    description: "Highly effective ready-to-use granular fly bait containing Propoxur. Attracts and controls houseflies rapidly in animal houses, stables, and garbage areas.",
    image: img_flycobait
  },
  {
    id: 2,
    name: "Marut Hand Compression Sprayer 6 (6L)",
    brand: "ASPEE",
    category: "equipment",
    toxicity: "Equipment",
    activeIngredient: "Brass Tank Sprayer",
    price: 4600,
    featured: true,
    newArrival: true,
    offer: false,
    description: "Heavy-duty brass tank compression sprayer built for pest control operators. 6-liter capacity with high-pressure discharge lance, nozzle, and pump assembly.",
    image: img_marut_sprayer
  },
  {
    id: 3,
    name: "Agenda EC (Fipronil 2.92% EC)",
    brand: "ENVU BAYER",
    category: "chemicals",
    toxicity: "Blue Label",
    activeIngredient: "Fipronil 2.92% w/w EC",
    price: 2800,
    featured: true,
    newArrival: false,
    offer: false,
    description: "Premium non-repellent liquid termiticide with structural protection. Works through lateral soil transfer to eliminate termite colonies around foundations.",
    image: img_agenda_ec
  },
  {
    id: 4,
    name: "K-Obiol (Deltamethrin 2.5% + PBO)",
    brand: "ENVU BAYER",
    category: "chemicals",
    toxicity: "Blue Label",
    activeIngredient: "Deltamethrin 2.5% + PBO",
    price: 3200,
    featured: false,
    newArrival: true,
    offer: true,
    description: "High-grade liquid grain protectant that controls stored grain beetles and moths. Fortified with Piperonyl Butoxide (PBO) for synergistic knockdown action.",
    image: img_kobiol
  },
  {
    id: 5,
    name: "K-Othrine Flow (Deltamethrin 2.5% SC)",
    brand: "ENVU BAYER",
    category: "chemicals",
    toxicity: "Blue Label",
    activeIngredient: "Deltamethrin 2.5% w/w SC",
    price: 2600,
    featured: true,
    newArrival: false,
    offer: true,
    description: "Odorless suspension concentrate for long-term residual management of bedbugs, mosquitoes, and crawling pests in domestic and public health sectors.",
    image: img_kothrine_flow
  },
  {
    id: 6,
    name: "K-Othrine WG (Deltamethrin 250 WG)",
    brand: "ENVU BAYER",
    category: "chemicals",
    toxicity: "Green Label",
    activeIngredient: "Deltamethrin 25.0% w/w WG",
    price: 1850,
    featured: false,
    newArrival: false,
    offer: false,
    description: "Water-dispersible granules that release pesticide particles without dust or odor. Provides extended efficacy against mosquitoes, flies, and structural pests.",
    image: img_kothrine_wg
  },
  {
    id: 7,
    name: "Maxforce Forte Cockroach Gel (Fipronil 0.05%)",
    brand: "ENVU BAYER",
    category: "chemicals",
    toxicity: "Green Label",
    activeIngredient: "Fipronil 0.05% w/w Gel",
    price: 520,
    featured: true,
    newArrival: false,
    offer: true,
    description: "Fast-acting cockroach gel bait syringe. Extremely appetizing food matrix that spreads through the population via cockroach necrophagy.",
    image: img_maxforce_forte
  },
  {
    id: 8,
    name: "Maxforce Fusion Cockroach Gel (Imidacloprid)",
    brand: "ENVU BAYER",
    category: "chemicals",
    toxicity: "Green Label",
    activeIngredient: "Imidacloprid 2.15% w/w Gel",
    price: 580,
    featured: false,
    newArrival: true,
    offer: false,
    description: "Premium gel bait syringe containing active Imidacloprid alongside taste stimulants. Targets gel-resistant cockroach strains effectively.",
    image: img_maxforce_fusion
  },
  {
    id: 9,
    name: "Maxforce Quantum Ant Bait Gel (Imidacloprid)",
    brand: "ENVU BAYER",
    category: "chemicals",
    toxicity: "Green Label",
    activeIngredient: "Imidacloprid 0.03% w/w Gel",
    price: 480,
    featured: true,
    newArrival: false,
    offer: true,
    description: "Clear fluid ant bait syringe using proprietary bait matrix technology. Attracts both sugar-seeking and protein-seeking ant colonies.",
    image: img_maxforce_quantum
  },
  {
    id: 10,
    name: "Premise 30.5SC Termiticide (Imidacloprid)",
    brand: "ENVU BAYER",
    category: "chemicals",
    toxicity: "Blue Label",
    activeIngredient: "Imidacloprid 30.5% SC",
    price: 3850,
    featured: true,
    newArrival: false,
    offer: false,
    description: "Top-tier imidacloprid suspension concentrate. Establishes a seamless non-repellent barrier in under-construction or post-construction foundations.",
    image: img_premise_sc
  },
  {
    id: 11,
    name: "Racumin Sure Paste Bait (Coumatetralyl)",
    brand: "ENVU BAYER",
    category: "chemicals",
    toxicity: "Blue Label",
    activeIngredient: "Coumatetralyl 0.0375% Paste",
    price: 350,
    featured: true,
    newArrival: true,
    offer: true,
    description: "Highly appetizing single-dose rodenticide paste bait. Resists molding in humid basements and agricultural storage environments.",
    image: img_racumin_sure
  },
  {
    id: 12,
    name: "Temprid SC Insecticide (Imidacloprid+Cyfluthrin)",
    brand: "ENVU BAYER",
    category: "chemicals",
    toxicity: "Yellow Label",
    activeIngredient: "Imidacloprid 21% + Beta-Cyfluthrin 10.5%",
    price: 4500,
    featured: true,
    newArrival: false,
    offer: false,
    description: "Dual-active pesticide combining contact knockdown and systemic residual power. Excellent for hard-to-kill bedbugs and spiders.",
    image: img_baraki
  },
  {
    id: 13,
    name: "QuickBayt Fly Bait (Imidacloprid 0.5%)",
    brand: "ENVU BAYER",
    category: "chemicals",
    toxicity: "Green Label",
    activeIngredient: "Imidacloprid 0.5% Granules",
    price: 950,
    featured: false,
    newArrival: false,
    offer: true,
    description: "Fast-acting granule bait designed to attract and control houseflies within minutes. Can be dry scattered or painted on surfaces as paste.",
    image: img_quick_bayt
  },
  {
    id: 14,
    name: "Cislin 2.5 EC Insecticide (Deltamethrin)",
    brand: "ENVU BAYER",
    category: "chemicals",
    toxicity: "Yellow Label",
    activeIngredient: "Deltamethrin 2.5% EC",
    price: 2100,
    featured: false,
    newArrival: true,
    offer: false,
    description: "Emulsifiable concentrate insecticide with swift flushing action. Extensively used for space sprays and misting treatments.",
    image: img_kingfog_ulv
  },
  {
    id: 15,
    name: "Responsar SC Insecticide (Beta-Cyfluthrin)",
    brand: "ENVU BAYER",
    category: "chemicals",
    toxicity: "Blue Label",
    activeIngredient: "Beta-Cyfluthrin 2.5% SC",
    price: 2400,
    featured: false,
    newArrival: false,
    offer: false,
    description: "Suspension concentrate offering robust contact insecticidal power. Highly suited for indoor residual spraying on walls and surfaces.",
    image: img_bilarv
  },
  {
    id: 16,
    name: "Ficam W Insecticide (Bendiocarb 80% WP)",
    brand: "ENVU BAYER",
    category: "chemicals",
    toxicity: "Yellow Label",
    activeIngredient: "Bendiocarb 80.0% w/w WP",
    price: 3800,
    featured: false,
    newArrival: false,
    offer: false,
    description: "Carbamate-based wettable powder for cockroach, flea, and wasp control. Vital tool for insecticide resistance rotation schemes.",
    image: img_solfac_wp10
  },
  {
    id: 17,
    name: "Solfac EW 050 Insecticide (Cyfluthrin)",
    brand: "ENVU BAYER",
    category: "chemicals",
    toxicity: "Blue Label",
    activeIngredient: "Beta-Cyfluthrin 5% EW",
    price: 2750,
    featured: false,
    newArrival: false,
    offer: false,
    description: "Oil-in-water emulsion insecticide. Specially designed for residual spraying and space misting against flies and mosquitoes.",
    image: img_solfac_wp10
  },
  {
    id: 18,
    name: "Solfac WP 10 Insecticide (Cyfluthrin)",
    brand: "ENVU BAYER",
    category: "chemicals",
    toxicity: "Yellow Label",
    activeIngredient: "Beta-Cyfluthrin 10% WP",
    price: 1550,
    featured: false,
    newArrival: false,
    offer: false,
    description: "Wettable powder insecticide offering excellent residual efficacy on porous surfaces like brick walls and timber structures.",
    image: img_solfac_wp10
  },
  {
    id: 19,
    name: "Coopex Dusting Powder (Permethrin)",
    brand: "ENVU BAYER",
    category: "chemicals",
    toxicity: "Green Label",
    activeIngredient: "Permethrin 0.5% Dust",
    price: 320,
    featured: false,
    newArrival: false,
    offer: false,
    description: "Dry dusting insecticidal powder. Ideal for dusting electrical conduits, subfloor voids, and crawlspaces where liquid spray is unsafe.",
    image: img_solfac_wp10
  },
  {
    id: 20,
    name: "Premise 75 WP Termiticide (Imidacloprid)",
    brand: "ENVU BAYER",
    category: "chemicals",
    toxicity: "Blue Label",
    activeIngredient: "Imidacloprid 75% WP",
    price: 4100,
    featured: false,
    newArrival: false,
    offer: false,
    description: "Highly concentrated wettable powder termiticide. Provides long-lasting residual barrier protection around masonry and wooden pillars.",
    image: img_premise_sc
  },
  {
    id: 21,
    name: "Racumin Wax Block Rodenticide",
    brand: "ENVU BAYER",
    category: "chemicals",
    toxicity: "Blue Label",
    activeIngredient: "Coumatetralyl 0.0375% wax blocks",
    price: 680,
    featured: false,
    newArrival: false,
    offer: false,
    description: "All-weather weatherized rodenticide block bait. Specially formulated with edible binders to resist moisture and high heat elements.",
    image: img_racumin_sure
  },
  {
    id: 22,
    name: "Racumin Tracking Powder (Coumatetralyl)",
    brand: "ENVU BAYER",
    category: "chemicals",
    toxicity: "Yellow Label",
    activeIngredient: "Coumatetralyl 0.75% powder",
    price: 850,
    featured: false,
    newArrival: false,
    offer: false,
    description: "Contact dust rodenticide for placement in ceiling voids and runway pipes. Rodents ingest the powder during natural self-grooming behavior.",
    image: img_racumin_sure
  },
  {
    id: 23,
    name: "Maxforce Platin Cockroach Gel (Clothianidin)",
    brand: "ENVU BAYER",
    category: "chemicals",
    toxicity: "Green Label",
    activeIngredient: "Clothianidin 1.0% w/w Gel",
    price: 620,
    featured: false,
    newArrival: false,
    offer: false,
    description: "Advanced gel bait featuring active Clothianidin. Targets cockroach nymphs and adults that avoid traditional baits.",
    image: img_maxforce_forte
  },
  {
    id: 24,
    name: "LOC Handy Thermal Fogging Machine (2L)",
    brand: "FOGGERS",
    category: "equipment",
    toxicity: "Equipment",
    activeIngredient: "Thermal Fogger Device",
    price: 12500,
    featured: true,
    newArrival: true,
    offer: false,
    description: "Compact 2-liter thermal fogger machine. Engineered for insect vector control and fogging inside warehouses or greenhouses.",
    image: img_loc_fogger
  },
  {
    id: 25,
    name: "Heranba Boxer EC (Cypermethrin 10% EC)",
    brand: "HERANBA INDUSTRIES LIMITED",
    category: "chemicals",
    toxicity: "Blue Label",
    activeIngredient: "Cypermethrin 10% EC",
    price: 680,
    featured: false,
    newArrival: false,
    offer: true,
    description: "Strong contact insecticide for household pest operations. Provides rapid knock-down against crawling bugs and flies.",
    image: img_protex_20ec
  },
  {
    id: 26,
    name: "PCI Sticky Fly Traps (Yellow Trap)",
    brand: "PCI PEST CONTROL PVT",
    category: "equipment",
    toxicity: "Equipment",
    activeIngredient: "Yellow Glue Board",
    price: 240,
    featured: false,
    newArrival: false,
    offer: true,
    description: "Non-poisonous yellow sticky sheets. Highly effective at trapping gnats, whiteflies, and houseflies in greenhouses and homes.",
    image: img_flycutor
  },
  {
    id: 27,
    name: "PCI Termiseal service Kit (DIY)",
    brand: "PCI PEST CONTROL PVT LTD",
    category: "chemicals",
    toxicity: "Green Label",
    activeIngredient: "Boric Acid + Applicator Set",
    price: 1650,
    featured: false,
    newArrival: true,
    offer: false,
    description: "Complete home anti-termite application kit. Features precise injection tubes and safety spray nozzles for crack treatment.",
    image: img_auto_mosquito
  },
  {
    id: 28,
    name: "Demand CS Insecticide (Lambda-Cyhalothrin)",
    brand: "SYNGENTA",
    category: "chemicals",
    toxicity: "Yellow Label",
    activeIngredient: "Lambda-Cyhalothrin 9.7% CS",
    price: 4950,
    featured: true,
    newArrival: true,
    offer: false,
    description: "Microencapsulated insecticide built with iCAP technology. Delivers up to 90 days of sustained mosquito, fly, and tick control.",
    image: img_zevictra
  },
  {
    id: 29,
    name: "Icon 10WP Insecticide (Lambda-Cyhalothrin)",
    brand: "SYNGENTA",
    category: "chemicals",
    toxicity: "Yellow Label",
    activeIngredient: "Lambda-Cyhalothrin 10% WP",
    price: 1250,
    featured: false,
    newArrival: false,
    offer: true,
    description: "Premium public health insecticide powder. Approved globally for Indoor Residual Spraying (IRS) program implementations.",
    image: img_icon_10wp
  },
  {
    id: 30,
    name: "Ultima Rat Cake (Bromadiolone 0.005%)",
    brand: "ULTIMA SEARCH",
    category: "chemicals",
    toxicity: "Blue Label",
    activeIngredient: "Bromadiolone 0.005% Cake",
    price: 190,
    featured: true,
    newArrival: false,
    offer: true,
    description: "Single-feed anticoagulant rodenticide cake bait. High palatability formula targets mice, house rats, and sewer rats.",
    image: img_ratol_glue
  },
  {
    id: 31,
    name: "Lancer Gold Insecticide (Acephate+Imidacloprid)",
    brand: "UPL LTD",
    category: "chemicals",
    toxicity: "Yellow Label",
    activeIngredient: "Acephate 50% + Imidacloprid 1.8% SP",
    price: 980,
    featured: false,
    newArrival: false,
    offer: true,
    description: "Systemic crop insect control chemical. Combines dual mode of action to safeguard plants against sucking pests and thrips.",
    image: img_banest_20ec
  }];

/* ─────────────────────────────────────────────────────────────────────────
   STATE VARIABLES
   ───────────────────────────────────────────────────────────────────────── */
let cart = [];
let activeCategory = 'all';     // Filter by brand link or general category
let activeTab = 'all';          // Tab: all, featured, new, offers
let searchQuery = '';
let selectedBrands = [];
let selectedToxicity = [];
let sortOption = 'default';
let currentUser = null;

// Temporary active checkout info
let currentOrderDetails = null;

/* ─────────────────────────────────────────────────────────────────────────
   DOCUMENT INITIALIZATION
   ───────────────────────────────────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  // Populate filter containers dynamically
  populateFilterOptions();

  // Load initial catalog render
  renderCatalog();
  updateCartBadge();
  setupEventListeners();
  startHeroCarousel();
});

/* ─────────────────────────────────────────────────────────────────────────
   POPULATE SIDEBAR FILTERS DYNAMICALLY
   ───────────────────────────────────────────────────────────────────────── */
function populateFilterOptions() {
  const brandContainer = document.getElementById("brand-filters-container");
  const typeContainer = document.getElementById("type-filters-container");

  if (brandContainer) {
    const uniqueBrands = [...new Set(PRODUCTS.map(p => p.brand))];
    brandContainer.innerHTML = uniqueBrands.map(brand => `
      <label class="filter-label">
        <input type="checkbox" value="${brand}" class="filter-checkbox brand-cb">
        <span class="custom-check">${brand}</span>
      </label>
    `).join('');
  }

  if (typeContainer) {
    const uniqueTypes = [...new Set(PRODUCTS.map(p => p.category))];
    typeContainer.innerHTML = uniqueTypes.map(type => {
      const typeLabel = type.charAt(0).toUpperCase() + type.slice(1);
      return `
        <label class="filter-label">
          <input type="checkbox" value="${type}" class="filter-checkbox category-cb">
          <span class="custom-check">${typeLabel}</span>
        </label>
      `;
    }).join('');
  }
}

/* ─────────────────────────────────────────────────────────────────────────
   EVENT LISTENERS SETUP
   ───────────────────────────────────────────────────────────────────────── */
function setupEventListeners() {
  // 1. Theme Switcher
  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark-theme");
      document.body.classList.toggle("light-theme");
      const isDark = document.body.classList.contains("dark-theme");
      showToast(isDark ? "Dark theme active" : "Light theme active", "info");
    });
  }

  // 2. Search Autocomplete & Clearing
  const searchInput = document.getElementById("product-search");
  const clearSearchBtn = document.getElementById("search-clear-btn");
  const suggestionsDropdown = document.getElementById("search-suggestions");

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.trim();
      
      // Reset active brand category links and sidebar filters to prevent conflicting zero-results
      if (searchQuery.length > 0) {
        activeCategory = "all";
        
        const navLinks = document.querySelectorAll(".nav-link");
        navLinks.forEach(l => {
          if (l.getAttribute("data-category") === "all") {
            l.classList.add("active");
          } else {
            l.classList.remove("active");
          }
        });

        const brandCbs = document.querySelectorAll(".brand-cb");
        const categoryCbs = document.querySelectorAll(".category-cb");
        const toxicityCbs = document.querySelectorAll("input[name='toxicity']");
        brandCbs.forEach(cb => cb.checked = false);
        categoryCbs.forEach(cb => cb.checked = false);
        toxicityCbs.forEach(cb => cb.checked = false);
        selectedBrands = [];
        selectedToxicity = [];
        
        if (clearSearchBtn) clearSearchBtn.style.display = "flex";
        renderSearchSuggestions(searchQuery);
      } else {
        if (clearSearchBtn) clearSearchBtn.style.display = "none";
        if (suggestionsDropdown) suggestionsDropdown.style.display = "none";
      }

      renderCatalog();
    });

    // Close suggestions dropdown when clicking outside
    document.addEventListener("click", (e) => {
      if (!searchInput.contains(e.target) && (!suggestionsDropdown || !suggestionsDropdown.contains(e.target))) {
        if (suggestionsDropdown) suggestionsDropdown.style.display = "none";
      }
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      searchQuery = "";
      clearSearchBtn.style.display = "none";
      if (suggestionsDropdown) suggestionsDropdown.style.display = "none";
      renderCatalog();
    });
  }

  // 3. Navigation Category Links
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      navLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");

      const catVal = link.getAttribute("data-category");
      activeCategory = catVal;

      // Reset conflicting search inputs and sidebar checkboxes on brand navigation
      searchQuery = "";
      if (searchInput) searchInput.value = "";
      if (clearSearchBtn) clearSearchBtn.style.display = "none";
      if (suggestionsDropdown) suggestionsDropdown.style.display = "none";

      const brandCbs = document.querySelectorAll(".brand-cb");
      const categoryCbs = document.querySelectorAll(".category-cb");
      const toxicityCbs = document.querySelectorAll("input[name='toxicity']");
      brandCbs.forEach(cb => cb.checked = false);
      categoryCbs.forEach(cb => cb.checked = false);
      toxicityCbs.forEach(cb => cb.checked = false);
      selectedBrands = [];
      selectedToxicity = [];

      renderCatalog();

      const catalogEl = document.getElementById("catalog");
      if (catalogEl) {
        catalogEl.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // 4. Tab Headers Filter
  const tabs = document.querySelectorAll(".tab-header");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      activeTab = tab.getAttribute("data-tab");
      renderCatalog();
    });
  });

  // 5. Sort Selector
  const sortSelect = document.getElementById("sort-select");
  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      sortOption = e.target.value;
      renderCatalog();
    });
  }

  // 6. Sidebar Brand Checkboxes (Dynamic ones)
  const brandFiltersWrap = document.getElementById("brand-filters-container");
  if (brandFiltersWrap) {
    brandFiltersWrap.addEventListener("change", () => {
      const checkedCbs = brandFiltersWrap.querySelectorAll(".brand-cb:checked");
      selectedBrands = Array.from(checkedCbs).map(cb => cb.value);
      renderCatalog();
    });
  }

  // 7. Sidebar Category Checkboxes (Dynamic ones)
  const typeFiltersWrap = document.getElementById("type-filters-container");
  if (typeFiltersWrap) {
    typeFiltersWrap.addEventListener("change", () => {
      const checkedCbs = typeFiltersWrap.querySelectorAll(".category-cb:checked");
      // If categories checked in sidebar, filter by them
      // We will handle it in renderCatalog
      renderCatalog();
    });
  }

  // 8. Sidebar Toxicity Checkboxes
  const toxicityCheckboxes = document.querySelectorAll("input[name='toxicity']");
  toxicityCheckboxes.forEach(cb => {
    cb.addEventListener("change", () => {
      const checkedCbs = document.querySelectorAll("input[name='toxicity']:checked");
      selectedToxicity = Array.from(checkedCbs).map(c => c.value);
      renderCatalog();
    });
  });

  // 9. Reset Filters pill button
  const clearFiltersBtn = document.getElementById("clear-filters-btn");
  if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener("click", () => {
      resetAllFilters();
    });
  }

  const resetEmptyBtn = document.getElementById("reset-empty-btn");
  if (resetEmptyBtn) {
    resetEmptyBtn.addEventListener("click", () => {
      resetAllFilters();
    });
  }

  // 10. Cart Drawer triggers
  const cartTriggerBtn = document.getElementById("cart-trigger-btn");
  const cartCloseBtn = document.getElementById("cart-close-btn");
  const cartShopNowBtn = document.getElementById("cart-shop-now-btn");
  const cartDrawer = document.getElementById("cart-drawer");

  if (cartTriggerBtn) {
    cartTriggerBtn.addEventListener("click", () => {
      openCartDrawer();
    });
  }
  if (cartCloseBtn) {
    cartCloseBtn.addEventListener("click", () => {
      closeCartDrawer();
    });
  }
  if (cartShopNowBtn) {
    cartShopNowBtn.addEventListener("click", () => {
      closeCartDrawer();
    });
  }
  if (cartDrawer) {
    cartDrawer.addEventListener("click", (e) => {
      if (e.target.id === "cart-drawer") {
        closeCartDrawer();
      }
    });
  }

  // 11. WhatsApp Enquiry Trigger
  const whatsappEnquireBtn = document.getElementById("whatsapp-enquire-btn");
  if (whatsappEnquireBtn) {
    whatsappEnquireBtn.addEventListener("click", () => {
      sendWhatsAppEnquiry();
    });
  }

  // 12. Product Quick view modal close
  const productModalCloseBtn = document.getElementById("product-modal-close-btn");
  const productModal = document.getElementById("product-modal");
  if (productModalCloseBtn) {
    productModalCloseBtn.addEventListener("click", () => {
      if (productModal) productModal.style.display = "none";
    });
  }
  if (productModal) {
    productModal.addEventListener("click", (e) => {
      if (e.target.id === "product-modal") {
        productModal.style.display = "none";
      }
    });
  }

  // 13. Auth Modal triggers
  const authTriggerBtn = document.getElementById("auth-trigger-btn");
  const authCloseBtn = document.getElementById("auth-close-btn");
  const authModal = document.getElementById("auth-modal");
  const loginForm = document.getElementById("login-form");
  const registerForm = document.getElementById("register-form");
  const tabLoginBtn = document.getElementById("tab-login-btn");
  const tabRegBtn = document.getElementById("tab-register-btn");

  if (authTriggerBtn) {
    authTriggerBtn.addEventListener("click", () => {
      if (currentUser) {
        // Logout simulation
        currentUser = null;
        authTriggerBtn.querySelector(".btn-text").innerText = "Sign In";
        const userDisplay = document.getElementById("user-display");
        if (userDisplay) userDisplay.innerText = "Guest";
        showToast("Logged out successfully", "info");
      } else {
        if (authModal) authModal.style.display = "flex";
      }
    });
  }
  if (authCloseBtn) {
    authCloseBtn.addEventListener("click", () => {
      if (authModal) authModal.style.display = "none";
    });
  }
  if (authModal) {
    authModal.addEventListener("click", (e) => {
      if (e.target.id === "auth-modal") {
        authModal.style.display = "none";
      }
    });
  }
  if (tabLoginBtn) {
    tabLoginBtn.addEventListener("click", () => {
      tabLoginBtn.classList.add("active");
      if (tabRegBtn) tabRegBtn.classList.remove("active");
      if (loginForm) loginForm.classList.add("active");
      if (registerForm) registerForm.classList.remove("active");
    });
  }
  if (tabRegBtn) {
    tabRegBtn.addEventListener("click", () => {
      tabRegBtn.classList.add("active");
      if (tabLoginBtn) tabLoginBtn.classList.remove("active");
      if (registerForm) registerForm.classList.add("active");
      if (loginForm) loginForm.classList.remove("active");
    });
  }
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("login-email").value;
      currentUser = { email };
      
      const userDisplay = document.getElementById("user-display");
      if (userDisplay) userDisplay.innerText = email.split('@')[0];
      
      if (authTriggerBtn) authTriggerBtn.querySelector(".btn-text").innerText = "Sign Out";
      if (authModal) authModal.style.display = "none";
      showToast(`Welcome back, ${email}`, "success");
    });
  }
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("reg-email").value;
      currentUser = { email };

      const userDisplay = document.getElementById("user-display");
      if (userDisplay) userDisplay.innerText = email.split('@')[0];

      if (authTriggerBtn) authTriggerBtn.querySelector(".btn-text").innerText = "Sign Out";
      if (authModal) authModal.style.display = "none";
      showToast(`Profile registered successfully for ${email}`, "success");
    });
  }

  // 14. Invoice & Payment flows removed to support direct WhatsApp enquiries

  // 16. Brand Shortcut clicks in Footer
  const brandShortcuts = document.querySelectorAll(".brand-shortcut");
  brandShortcuts.forEach(sc => {
    sc.addEventListener("click", (e) => {
      e.preventDefault();
      resetAllFilters();
      const brandVal = sc.getAttribute("data-brand").toLowerCase();
      
      // Select appropriate checkbox
      const brandCbs = document.querySelectorAll(".brand-cb");
      brandCbs.forEach(cb => {
        if (cb.value.toLowerCase() === brandVal) {
          cb.checked = true;
          selectedBrands = [cb.value];
        }
      });
      renderCatalog();
      
      const catalogEl = document.getElementById("catalog");
      if (catalogEl) {
        catalogEl.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // 17. Clinical Consultation Form Submission (About Section)
  const clinicalForm = document.getElementById("consultation-form");
  if (clinicalForm) {
    clinicalForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const name = document.getElementById("name").value;
      const phone = document.getElementById("phone").value;
      const email = document.getElementById("email").value;
      const pestIssue = document.getElementById("pest-issue").value;
      const message = document.getElementById("message").value;

      showToast(`Thank you ${name}. Your consultation request regarding "${pestIssue}" was sent!`, "success");
      clinicalForm.reset();
    });
  }

  // 18. FAQ Accordion Toggle
  const accordionTriggers = document.querySelectorAll(".accordion-trigger");
  accordionTriggers.forEach(trigger => {
    trigger.addEventListener("click", () => {
      const currentItem = trigger.closest(".accordion-item");
      const isCurrentlyActive = currentItem.classList.contains("active");

      // Close all accordion items in the same container
      const parentAccordion = trigger.closest(".faq-accordion");
      if (parentAccordion) {
        parentAccordion.querySelectorAll(".accordion-item").forEach(item => {
          item.classList.remove("active");
        });
      }

      // If it wasn't active, expand it
      if (!isCurrentlyActive) {
        currentItem.classList.add("active");
      }
    });
  });
}

/* ─────────────────────────────────────────────────────────────────────────
   CATALOG RENDERING
   ───────────────────────────────────────────────────────────────────────── */
function renderCatalog() {
  const grid = document.getElementById("products-grid");
  const emptyBox = document.getElementById("empty-state");
  const statusText = document.getElementById("filter-status-text");
  const filterQueryText = document.getElementById("filter-search-query");

  if (!grid) return;

  // Read sidebar category checkboxes
  const categoryCbs = document.querySelectorAll(".category-cb:checked");
  const sidebarCategories = Array.from(categoryCbs).map(cb => cb.value);

  // Filter products based on active criteria
  let filtered = PRODUCTS.filter(prod => {
    // 1. Navigation Brand/Category Links
    if (activeCategory !== 'all') {
      const activeLower = activeCategory.toLowerCase();
      // If category mapping
      if (activeLower === 'envu' && !prod.brand.toLowerCase().includes('envu') && !prod.brand.toLowerCase().includes('bayer')) return false;
      if (activeLower === 'syngenta' && !prod.brand.toLowerCase().includes('syngenta')) return false;
      if (activeLower === 'upl' && !prod.brand.toLowerCase().includes('upl')) return false;
      if (activeLower === 'ultima' && !prod.brand.toLowerCase().includes('ultima')) return false;
      if (activeLower === 'heranba' && !prod.brand.toLowerCase().includes('heranba')) return false;
      if (activeLower === 'aspee' && !prod.brand.toLowerCase().includes('aspee')) return false;
      if (activeLower === 'foggers' && !prod.brand.toLowerCase().includes('fogger')) return false;
    }

    // 2. Tab filters
    if (activeTab === 'featured' && !prod.featured) return false;
    if (activeTab === 'new' && !prod.newArrival) return false;
    if (activeTab === 'offers' && !prod.offer) return false;

    // 3. Search query
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const nameMatch = prod.name.toLowerCase().includes(q);
      const brandMatch = prod.brand.toLowerCase().includes(q);
      const activeMatch = prod.activeIngredient.toLowerCase().includes(q);
      if (!nameMatch && !brandMatch && !activeMatch) return false;
    }

    // 4. Sidebar Brand Checkboxes
    if (selectedBrands.length > 0 && !selectedBrands.includes(prod.brand)) {
      return false;
    }

    // 5. Sidebar Category Checkboxes
    if (sidebarCategories.length > 0 && !sidebarCategories.includes(prod.category)) {
      return false;
    }

    // 6. Sidebar Toxicity Level Checkboxes
    if (selectedToxicity.length > 0 && !selectedToxicity.includes(prod.toxicity)) {
      return false;
    }

    return true;
  });

  // Sort products
  if (sortOption === 'price-asc') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortOption === 'price-desc') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortOption === 'name-asc') {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }

  // Update status labels
  if (searchQuery) {
    if (statusText) statusText.style.display = "flex";
    if (filterQueryText) filterQueryText.innerText = searchQuery;
  } else {
    if (statusText) statusText.style.display = "none";
  }

  // Draw products
  if (filtered.length === 0) {
    grid.style.display = "none";
    if (emptyBox) emptyBox.style.display = "block";
    return;
  }

  grid.style.display = "grid";
  if (emptyBox) emptyBox.style.display = "none";

  grid.innerHTML = filtered.map(prod => {
    let toxicClass = "";
    let toxicLabel = "";
    if (prod.toxicity === "Yellow Label") {
      toxicClass = "yellow-label";
      toxicLabel = "Highly Toxic";
    } else if (prod.toxicity === "Blue Label") {
      toxicClass = "blue-label";
      toxicLabel = "Moderately Toxic";
    } else if (prod.toxicity === "Green Label") {
      toxicClass = "green-label";
      toxicLabel = "Slightly Toxic";
    } else {
      toxicClass = "equipment";
      toxicLabel = "Pest Equipment";
    }

    return `
      <article class="product-card" data-product-id="${prod.id}">
        <div class="product-img-wrap">
          <span class="toxic-band-tag ${toxicClass}">${toxicLabel}</span>
          <img src="${prod.image}" alt="${prod.name}">
          <div class="card-overlay">
            <button class="overlay-action-btn" onclick="openProductQuickView(${prod.id})" title="Quick View">
              <i data-lucide="eye"></i>
            </button>
            <button class="overlay-action-btn" onclick="addToCart(${prod.id})" title="Add to Cart">
              <i data-lucide="shopping-cart"></i>
            </button>
          </div>
        </div>
        <div class="product-details">
          <span class="prod-brand">${prod.brand}</span>
          <h4 class="prod-name">${prod.name}</h4>
          <p class="prod-active-ing">${prod.activeIngredient}</p>
          <div class="prod-footer-row">
            <span class="prod-price">₹${prod.price.toLocaleString('en-IN')}</span>
            <button class="add-cart-circle-btn" onclick="addToCart(${prod.id})" title="Add to Cart">
              <i data-lucide="plus"></i>
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');

  lucide.createIcons();
}

/* ─────────────────────────────────────────────────────────────────────────
   SEARCH AUTOCOMPLETE SUGGESTIONS
   ───────────────────────────────────────────────────────────────────────── */
function renderSearchSuggestions(query) {
  const dropdown = document.getElementById("search-suggestions");
  if (!dropdown) return;

  const q = query.toLowerCase();
  const matches = PRODUCTS.filter(prod => 
    prod.name.toLowerCase().includes(q) || prod.brand.toLowerCase().includes(q)
  ).slice(0, 5);

  if (matches.length === 0) {
    dropdown.style.display = "none";
    return;
  }

  dropdown.style.display = "block";
  dropdown.innerHTML = matches.map(prod => `
    <div class="suggestion-item" onclick="selectSearchSuggestion('${prod.name.replace(/'/g, "\\'")}')">
      <img src="${prod.image}" alt="${prod.name}" class="suggestion-img">
      <div class="suggestion-info">
        <span class="suggestion-name">${prod.name}</span>
        <span class="suggestion-brand">${prod.brand}</span>
      </div>
    </div>
  `).join('');
}

function selectSearchSuggestion(name) {
  const searchInput = document.getElementById("product-search");
  const suggestionsDropdown = document.getElementById("search-suggestions");
  if (searchInput) {
    searchInput.value = name;
    searchQuery = name;
  }
  if (suggestionsDropdown) {
    suggestionsDropdown.style.display = "none";
  }

  // Reset active brand category links and sidebar filters to prevent conflicting zero-results
  activeCategory = "all";
  
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach(l => {
    if (l.getAttribute("data-category") === "all") {
      l.classList.add("active");
    } else {
      l.classList.remove("active");
    }
  });

  const brandCbs = document.querySelectorAll(".brand-cb");
  const categoryCbs = document.querySelectorAll(".category-cb");
  const toxicityCbs = document.querySelectorAll("input[name='toxicity']");
  brandCbs.forEach(cb => cb.checked = false);
  categoryCbs.forEach(cb => cb.checked = false);
  toxicityCbs.forEach(cb => cb.checked = false);
  selectedBrands = [];
  selectedToxicity = [];

  renderCatalog();
}

function resetAllFilters() {
  const brandCbs = document.querySelectorAll(".brand-cb");
  const categoryCbs = document.querySelectorAll(".category-cb");
  const toxicityCbs = document.querySelectorAll("input[name='toxicity']");
  const searchInput = document.getElementById("product-search");
  const clearSearchBtn = document.getElementById("search-clear-btn");
  const navLinks = document.querySelectorAll(".nav-link");

  brandCbs.forEach(cb => cb.checked = false);
  categoryCbs.forEach(cb => cb.checked = false);
  toxicityCbs.forEach(cb => cb.checked = false);
  
  if (searchInput) searchInput.value = "";
  if (clearSearchBtn) clearSearchBtn.style.display = "none";

  navLinks.forEach(l => l.classList.remove("active"));
  const allLink = Array.from(navLinks).find(l => l.getAttribute("data-category") === "all");
  if (allLink) allLink.classList.add("active");

  activeCategory = "all";
  searchQuery = "";
  selectedBrands = [];
  selectedToxicity = [];
  renderCatalog();
  showToast("All filters successfully reset", "info");
}

/* ─────────────────────────────────────────────────────────────────────────
   CART ACTIONS
   ───────────────────────────────────────────────────────────────────────── */
function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.product.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ product, quantity: 1 });
  }

  updateCartBadge();
  showToast(`Added ${product.name.split('(')[0]} to cart`, "success");
}

function updateCartBadge() {
  const badge = document.querySelector(".cart-count");
  if (!badge) return;

  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  badge.innerText = count;
}

function changeCartItemQty(productId, change) {
  const item = cart.find(item => item.product.id === productId);
  if (!item) return;

  item.quantity += change;
  if (item.quantity <= 0) {
    cart = cart.filter(i => i.product.id !== productId);
  }

  updateCartBadge();
  renderCartDrawerContents();
}

function removeCartItem(productId) {
  cart = cart.filter(i => i.product.id !== productId);
  updateCartBadge();
  renderCartDrawerContents();
  showToast("Removed item from cart", "info");
}

/* ─────────────────────────────────────────────────────────────────────────
   CART DRAWER & RENDERING
   ───────────────────────────────────────────────────────────────────────── */
function openCartDrawer() {
  const drawer = document.getElementById("cart-drawer");
  if (drawer) {
    drawer.style.display = "flex";
    renderCartDrawerContents();
  }
}

function closeCartDrawer() {
  const drawer = document.getElementById("cart-drawer");
  if (drawer) {
    drawer.style.display = "none";
  }
}

function renderCartDrawerContents() {
  const listContainer = document.getElementById("cart-items-list");
  const emptyState = document.getElementById("cart-empty-state");
  const footer = document.getElementById("cart-summary-footer");

  const subtotalEl = document.getElementById("cart-subtotal");
  const gstEl = document.getElementById("cart-gst");
  const totalEl = document.getElementById("cart-total");

  if (!listContainer || !emptyState || !footer) return;

  if (cart.length === 0) {
    listContainer.style.display = "none";
    emptyState.style.display = "flex";
    footer.style.display = "none";
    return;
  }

  listContainer.style.display = "flex";
  emptyState.style.display = "none";
  footer.style.display = "block";

  listContainer.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.product.image}" alt="${item.product.name}" class="cart-item-img">
      <div class="cart-item-details">
        <span class="cart-item-name">${item.product.name}</span>
        <span class="cart-item-price">₹${(item.product.price * item.quantity).toLocaleString('en-IN')}</span>
        <div class="cart-item-controls">
          <div class="qty-stepper">
            <button onclick="changeCartItemQty(${item.product.id}, -1)">-</button>
            <span>${item.quantity}</span>
            <button onclick="changeCartItemQty(${item.product.id}, 1)">+</button>
          </div>
          <button class="remove-item-btn" onclick="removeCartItem(${item.product.id})">
            <i data-lucide="trash-2"></i> Remove
          </button>
        </div>
      </div>
    </div>
  `).join('');

  // Math
  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const gst = Math.round(subtotal * 0.18);
  const total = subtotal + gst;

  if (subtotalEl) subtotalEl.innerText = `₹${subtotal.toLocaleString('en-IN')}`;
  if (gstEl) gstEl.innerText = `₹${gst.toLocaleString('en-IN')}`;
  if (totalEl) totalEl.innerText = `₹${total.toLocaleString('en-IN')}`;

  lucide.createIcons();
}

/* ─────────────────────────────────────────────────────────────────────────
   PRODUCT QUICK VIEW MODAL
   ───────────────────────────────────────────────────────────────────────── */
function openProductQuickView(productId) {
  const prod = PRODUCTS.find(p => p.id === productId);
  if (!prod) return;

  const modal = document.getElementById("product-modal");
  const modalBody = document.getElementById("product-modal-body");

  if (!modal || !modalBody) return;

  let toxicClass = "";
  let toxicLabel = "";
  if (prod.toxicity === "Yellow Label") {
    toxicClass = "yellow-label";
    toxicLabel = "Highly Toxic (Yellow Triangle)";
  } else if (prod.toxicity === "Blue Label") {
    toxicClass = "blue-label";
    toxicLabel = "Moderately Toxic (Blue Triangle)";
  } else if (prod.toxicity === "Green Label") {
    toxicClass = "green-label";
    toxicLabel = "Slightly Toxic (Green Triangle)";
  } else {
    toxicClass = "equipment";
    toxicLabel = "Pest Control Equipment";
  }

  modalBody.innerHTML = `
    <div class="modal-img-col">
      <img src="${prod.image}" alt="${prod.name}">
    </div>
    <div class="modal-details-col">
      <span class="modal-brand">${prod.brand}</span>
      <h2 class="modal-title">${prod.name}</h2>
      <div class="modal-metadata">
        <span class="meta-chip toxicity-chip ${toxicClass}">${toxicLabel}</span>
        <span class="meta-chip active-ingredient-chip">Active Ingredient: ${prod.activeIngredient}</span>
      </div>
      <p class="modal-desc">${prod.description}</p>
      <div class="modal-action-row">
        <span class="modal-price">₹${prod.price.toLocaleString('en-IN')}</span>
        <button class="modal-add-cart-btn" onclick="addToCart(${prod.id}); document.getElementById('product-modal').style.display='none';">
          <i data-lucide="shopping-cart"></i> Add to Cart
        </button>
      </div>
    </div>
  `;

  modal.style.display = "flex";
  lucide.createIcons();
}

/* ─────────────────────────────────────────────────────────────────────────
   WHATSAPP ENQUIRY SYSTEM
   ───────────────────────────────────────────────────────────────────────── */
function sendWhatsAppEnquiry() {
  if (cart.length === 0) {
    showToast("Please add products to your cart first", "error");
    return;
  }

  const whatsappNumber = "919444904349";
  let message = `Hello Harith Garden & Pest Clinic,\n\n`;
  message += `I would like to enquire about availability and pricing for the following products in my cart:\n\n`;

  cart.forEach((item, index) => {
    const prodName = item.product.name;
    const qty = item.quantity;
    const price = item.product.price;
    const itemTotal = price * qty;
    message += `${index + 1}. *${prodName}*\n`;
    message += `   Quantity: ${qty}\n`;
    message += `   Price: ₹${price.toLocaleString('en-IN')} (Total: ₹${itemTotal.toLocaleString('en-IN')})\n\n`;
  });

  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const gst = Math.round(subtotal * 0.18);
  const grandTotal = subtotal + gst;

  message += `*Subtotal:* ₹${subtotal.toLocaleString('en-IN')}\n`;
  message += `*GST (18%):* ₹${gst.toLocaleString('en-IN')}\n`;
  message += `*Estimated Grand Total:* ₹${grandTotal.toLocaleString('en-IN')}\n\n`;
  message += `Please confirm availability, delivery options, and payment instructions. Thank you!`;

  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

  window.open(whatsappUrl, '_blank');
  showToast("Redirecting to WhatsApp...", "success");
  closeCartDrawer();
}

/* ─────────────────────────────────────────────────────────────────────────
   HERO AUTO-CAROUSEL
   ───────────────────────────────────────────────────────────────────────── */
let currentHeroSlide = 0;
let heroTimer = null;

function startHeroCarousel() {
  const slides = document.querySelectorAll(".carousel-slide");
  const indicators = document.querySelectorAll(".visual-carousel .indicator");

  if (slides.length === 0) return;

  // Dynamically load real catalog images from images.js for the hero slides
  try {
    if (slides[0] && typeof img_kothrine_flow !== "undefined") {
      const img1 = slides[0].querySelector("img");
      if (img1) img1.src = img_kothrine_flow;
    }
    if (slides[1] && typeof img_icon_10wp !== "undefined") {
      const img2 = slides[1].querySelector("img");
      if (img2) img2.src = img_icon_10wp;
    }
    if (slides[2] && typeof img_loc_fogger !== "undefined") {
      const img3 = slides[2].querySelector("img");
      if (img3) img3.src = img_loc_fogger;
    }
  } catch (e) {
    console.error("Error loading hero images: ", e);
  }

  const nextHeroSlide = () => {
    slides[currentHeroSlide].classList.remove("active");
    if (indicators[currentHeroSlide]) indicators[currentHeroSlide].classList.remove("active");

    currentHeroSlide = (currentHeroSlide + 1) % slides.length;

    slides[currentHeroSlide].classList.add("active");
    if (indicators[currentHeroSlide]) indicators[currentHeroSlide].classList.add("active");
  };

  heroTimer = setInterval(nextHeroSlide, 4500);

  // Manual click indicators
  indicators.forEach((ind, index) => {
    ind.addEventListener("click", () => {
      clearInterval(heroTimer);
      
      slides[currentHeroSlide].classList.remove("active");
      if (indicators[currentHeroSlide]) indicators[currentHeroSlide].classList.remove("active");

      currentHeroSlide = index;

      slides[currentHeroSlide].classList.add("active");
      if (indicators[currentHeroSlide]) indicators[currentHeroSlide].classList.add("active");

      heroTimer = setInterval(nextHeroSlide, 4500);
    });
  });
}

/* ─────────────────────────────────────────────────────────────────────────
   TOAST SYSTEM
   ───────────────────────────────────────────────────────────────────────── */
function showToast(message, type = "success") {
  const wrapper = document.getElementById("toast-wrapper");
  if (!wrapper) return;

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;

  let iconName = "check-circle";
  if (type === "error") iconName = "alert-circle";
  if (type === "info") iconName = "info";

  toast.innerHTML = `<i data-lucide="${iconName}"></i> <span>${message}</span>`;
  wrapper.appendChild(toast);
  lucide.createIcons();

  // Animate out
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(40px)";
    toast.style.transition = "all 0.4s ease";
    setTimeout(() => {
      toast.remove();
    }, 400);
  }, 3000);
}
