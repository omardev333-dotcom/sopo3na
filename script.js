
// ==================================
// Sopo3na Website
// ==================================

// WhatsApp Number
const whatsappNumber = "201036803068";

// ==================================
// Products
// ==================================

const products = [
    {
        name: "شنط سبوع مطبوعة",
        description: "شنط مميزة بطباعة اسم المولود وتصميمات جميلة.",
        icon: "🛍️",
        category: "bags"
    },
    {
        name: "كروت سبوع",
        description: "كروت بأسماء المواليد وتصميمات حسب الطلب.",
        icon: "💌",
        category: "cards"
    },
    {
        name: "استيكرات أسماء",
        description: "استيكرات مخصصة باسم المولود.",
        icon: "🏷️",
        category: "stickers"
    },
    {
        name: "علب توزيعات",
        description: "علب أنيقة لتقديم توزيعات السبوع.",
        icon: "🎁",
        category: "boxes"
    },
    {
        name: "شنط هدايا",
        description: "شنط بأشكال وتصميمات مختلفة.",
        icon: "🛍️",
        category: "bags"
    },
    {
        name: "كروت تهنئة",
        description: "كروت بتصميمات تناسب فرحة المولود.",
        icon: "💝",
        category: "cards"
    },
    {
        name: "منتجات متنوعة",
        description: "منتجات أخرى لتجهيز السبوع.",
        icon: "🌸",
        category: "other"
    }
];

// ==================================
// Offers
// ==================================

const offers = [
    {
        name: "عروض السبوع",
        description: "اكتشف عروضنا المميزة لتجهيز السبوع.",
        icon: "👶"
    },
    {
        name: "عروض أعياد الميلاد",
        description: "تجهيزات وهدايا مميزة لأعياد الميلاد.",
        icon: "🎂"
    },
    {
        name: "عروض كتب الكتاب",
        description: "تصميمات وتجهيزات مميزة لكتب الكتاب.",
        icon: "💍"
    }
];

// ==================================
// Elements
// ==================================

const productsWrapper = document.querySelector(
    ".products-slider .swiper-wrapper"
);

const offersWrapper = document.querySelector(
    ".offers-slider .swiper-wrapper"
);

const searchInput = document.getElementById("searchInput");

const filters = document.querySelectorAll(".filter");

let currentCategory = "all";

// ==================================
// WhatsApp Link
// ==================================

function createWhatsAppLink(message) {

    return "https://api.whatsapp.com/send?phone=" +
        whatsappNumber +
        "&text=" +
        encodeURIComponent(message);

}

// ==================================
// Display Products
// ==================================

function displayProducts() {

    const search = searchInput.value.trim().toLowerCase();

    const filtered = products.filter(product => {

        const matchesCategory =
            currentCategory === "all" ||
            product.category === currentCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(search) ||
            product.description.toLowerCase().includes(search);

        return matchesCategory && matchesSearch;

    });

    if (filtered.length === 0) {

        productsWrapper.innerHTML = `
            <div class="swiper-slide">
                <p>لا توجد منتجات مطابقة لبحثك.</p>
            </div>
        `;

        return;
    }

    productsWrapper.innerHTML = filtered.map(product => {

        const message =
            "السلام عليكم، عايز أطلب " +
            product.name +
            " من سبوعنا. ممكن أعرف التفاصيل؟";

        return `
            <article class="swiper-slide product-card">

                <div class="product-icon">
                    ${product.icon}
                </div>

                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <a
                    href="${createWhatsAppLink(message)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="order-btn">

                    اطلب الآن عبر واتساب

                </a>

            </article>
        `;

    }).join("");

    if (productsSwiper) {
        productsSwiper.update();
        productsSwiper.slideTo(0);
    }

}

// ==================================
// Display Offers
// ==================================

function displayOffers() {

    offersWrapper.innerHTML = offers.map(offer => {

        const message =
            "السلام عليكم، عايز أعرف تفاصيل " +
            offer.name +
            " من سبوعنا.";

        return `
            <article class="swiper-slide offer-card">

                <div class="product-icon">
                    ${offer.icon}
                </div>

                <h3>${offer.name}</h3>

                <p>${offer.description}</p>

                <a
                    href="${createWhatsAppLink(message)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="order-btn">

                    اطلب العرض

                </a>

            </article>
        `;

    }).join("");

    if (offersSwiper) {
        offersSwiper.update();
    }

}

// ==================================
// Initialize Products Swiper
// ==================================

const productsSwiper = new Swiper(".products-slider", {

    loop: true,
    spaceBetween: 20,
    grabCursor: true,

    autoplay: {
        delay: 3000,
        disableOnInteraction: false
    },

    pagination: {
        el: ".products-slider .swiper-pagination",
        clickable: true
    },

    navigation: {
        nextEl: ".products-slider .swiper-button-next",
        prevEl: ".products-slider .swiper-button-prev"
    },

    breakpoints: {
        0: {
            slidesPerView: 1
        },
        576: {
            slidesPerView: 2
        },
        992: {
            slidesPerView: 3
        }
    }

});

// ==================================
// Initialize Offers Swiper
// ==================================

const offersSwiper = new Swiper(".offers-slider", {

    loop: true,
    spaceBetween: 20,
    grabCursor: true,

    autoplay: {
        delay: 3500,
        disableOnInteraction: false
    },

    pagination: {
        el: ".offers-slider .swiper-pagination",
        clickable: true
    },

    navigation: {
        nextEl: ".offers-slider .swiper-button-next",
        prevEl: ".offers-slider .swiper-button-prev"
    },

    breakpoints: {
        0: {
            slidesPerView: 1
        },
        576: {
            slidesPerView: 2
        },
        992: {
            slidesPerView: 3
        }
    }

});

// ==================================
// Filter Products
// ==================================

filters.forEach(button => {

    button.addEventListener("click", () => {

        filters.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        currentCategory = button.dataset.category;

        displayProducts();

    });

});

// ==================================
// Search Products
// ==================================

if (searchInput) {
    searchInput.addEventListener("input", displayProducts);
}

// ==================================
// Mobile Menu
// ==================================

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("show");
    });

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {
            navLinks.classList.remove("show");
        });

    });

}

// ==================================
// Current Year
// ==================================

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// ==================================
// Back To Top
// ==================================

const topBtn = document.getElementById("topBtn");

if (topBtn) {

    window.addEventListener("scroll", () => {

        topBtn.style.display =
            window.scrollY > 300 ? "block" : "none";

    });

    topBtn.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

// ==================================
// Initial Display
// ==================================

displayProducts();
displayOffers();
