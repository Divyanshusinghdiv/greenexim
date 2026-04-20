const productCategories = [
  {
    category: "Brake System",
    products: [
      {
        name: "Brake Fluid",
        description: "High-boiling-point fluid for smooth, responsive braking and corrosion protection in hydraulic brake and clutch systems.",
        variants: ["DOT 3", "DOT 4", "100 ml", "250 ml", "500 ml"],
        image: "https://images.unsplash.com/photo-1635437536607-b8572f443763?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Brake Pads",
        description: "Asbestos-free friction pads engineered for strong stopping power, all-weather durability, and comfortable riding.",
        variants: ["2W applications", "Asbestos-free"],
        image: "https://images.unsplash.com/photo-1613214149922-f1809c99b414?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Brake Shoes",
        description: "Reliable brake shoes designed for controlled stopping, consistent wear, reduced noise, and corrosion resistance.",
        variants: ["2W", "3W", "OEM fit"],
        image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Master Cylinder",
        description: "Precision hydraulic pressure component for efficient braking response, leakage protection, and dependable control.",
        variants: ["3W", "Cylinder kits"],
        image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=900&q=80",
      },
    ],
  },
  {
    category: "Engine & Transmission",
    products: [
      {
        name: "Clutch Plates",
        description: "Durable clutch plates for smooth power transfer, easier gear shifting, better pickup, and jerk-free riding.",
        variants: ["2W", "3W", "Pressure plates"],
        image: "https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Chain & Sprocket",
        description: "Drive kits built for efficient transmission, reliable fitment, and long service life in daily-use vehicles.",
        variants: ["Kit sets", "2W applications"],
        image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "CVT Belt",
        description: "Flexible belt drive solution for smooth acceleration, dependable grip, and consistent scooter transmission performance.",
        variants: ["Scooter range", "Belt drive"],
        image: "https://images.unsplash.com/photo-1558981359-219d6364c9c8?auto=format&fit=crop&w=900&q=80",
      },
    ],
  },
  {
    category: "Electrical",
    products: [
      {
        name: "Coil Plate",
        description: "Lighting coil and stator assembly made for stable power generation, better illumination, and battery support.",
        variants: ["3W", "Copper winding"],
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Spark Plug",
        description: "Ignition component selected for dependable starting, efficient combustion, and smooth everyday engine performance.",
        variants: ["2W", "3W"],
        image: "https://images.unsplash.com/photo-1622818428997-4f31f5ab4efb?auto=format&fit=crop&w=900&q=80",
      },
    ],
  },
  {
    category: "Filters",
    products: [
      {
        name: "Air Filter",
        description: "Protects the engine by reducing dust intake and supporting cleaner airflow for better combustion efficiency.",
        variants: ["Foam", "Paper type"],
        image: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Oil Filter",
        description: "Helps maintain oil cleanliness by trapping contaminants that can affect engine life and performance.",
        variants: ["2W", "3W"],
        image: "https://images.unsplash.com/photo-1625047509168-a7026f36de04?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Fuel Filter",
        description: "Supports cleaner fuel delivery by filtering impurities before they reach sensitive fuel system components.",
        variants: ["Inline", "Vehicle specific"],
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
      },
    ],
  },
  {
    category: "Lubricants",
    products: [
      {
        name: "Engine Oil",
        description: "Lubrication support for reduced friction, heat control, smoother engine operation, and component protection.",
        variants: ["2W", "3W", "Multiple grades"],
        image: "https://images.unsplash.com/photo-1632833239869-a37e3a5806d2?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Gear Oil",
        description: "Protective lubricant for transmission systems exposed to load, heat, and regular stop-start conditions.",
        variants: ["Gearbox use", "Export packs"],
        image: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Grease",
        description: "Heavy-duty lubrication for moving parts requiring lasting protection against friction, water, and wear.",
        variants: ["Workshop use", "Multipurpose"],
        image: "https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Coolant",
        description: "Cooling system fluid that helps regulate temperature and protect components from corrosion and overheating.",
        variants: ["Ready to use", "Concentrate"],
        image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=900&q=80",
      },
    ],
  },
  {
    category: "Others",
    products: [
      {
        name: "Gaskets",
        description: "Sealing components designed to prevent leakage, maintain compression, and support reliable engine assembly.",
        variants: ["Engine sets", "Vehicle specific"],
        image: "https://images.unsplash.com/photo-1581092160607-ee22731c3170?auto=format&fit=crop&w=900&q=80",
      },
    ],
  },
];

const navLinks = document.querySelector(".nav-links");
const menuToggle = document.querySelector(".menu-toggle");
const categoryTabs = document.querySelector("#categoryTabs");
const productsWrap = document.querySelector("#productsWrap");
const form = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");

function renderTabs() {
  const allButton = createTab("All", "all", true);
  categoryTabs.appendChild(allButton);

  productCategories.forEach((group) => {
    categoryTabs.appendChild(createTab(group.category, group.category));
  });
}

function createTab(label, value, active = false) {
  const button = document.createElement("button");
  button.className = `category-tab${active ? " active" : ""}`;
  button.type = "button";
  button.textContent = label;
  button.dataset.category = value;
  button.addEventListener("click", () => {
    document.querySelectorAll(".category-tab").forEach((tab) => tab.classList.remove("active"));
    button.classList.add("active");
    renderProducts(value);
  });
  return button;
}

function renderProducts(filter = "all") {
  const groups = filter === "all" ? productCategories : productCategories.filter((group) => group.category === filter);

  productsWrap.innerHTML = groups
    .map(
      (group) => `
        <section class="category-block" aria-labelledby="${slugify(group.category)}">
          <h3 class="category-title" id="${slugify(group.category)}">${group.category}</h3>
          <div class="product-grid">
            ${group.products.map(renderProductCard).join("")}
          </div>
        </section>
      `,
    )
    .join("");
}

function renderProductCard(product) {
  const variants = product.variants?.length
    ? `<div class="variant-list">${product.variants.map((variant) => `<span class="product-variant">${variant}</span>`).join("")}</div>`
    : "";

  return `
    <article class="product-card reveal visible">
      <img src="${product.image}" alt="${product.name}" loading="lazy" />
      <div class="product-body">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        ${variants}
      </div>
    </article>
  `;
}

function slugify(value) {
  return value.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function setupNavigation() {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".nav-links a, .footer-links a, .hero-actions a, .text-link").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

function setupActiveLinks() {
  const sections = [...document.querySelectorAll("main section[id]")];
  const links = [...document.querySelectorAll(".nav-links a")];

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
      });
    },
    { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 },
  );

  sections.forEach((section) => observer.observe(section));
}

function setupRevealAnimations() {
  const revealElements = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );

  revealElements.forEach((element) => observer.observe(element));
}

function setupForm() {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = data.get("name");
    formStatus.textContent = `Thank you, ${name}. Your enquiry is ready to send to contact@greeneximtraders.com.`;
    form.reset();
  });
}

renderTabs();
renderProducts();
setupNavigation();
setupActiveLinks();
setupRevealAnimations();
setupForm();
