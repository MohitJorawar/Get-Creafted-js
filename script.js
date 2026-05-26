
// --- Product Data ---
const defaultProducts = [
    {
        id: 1,
        name: "Anti-Tarnish Golden Necklace",
        price: 1299,
        category: "Jewellery",
        subCategory: "Necklaces",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80",
        description: "An elegant, anti-tarnish golden necklace designed for everyday wear. Its minimalist design perfectly complements both casual outfits and formal evening wear. Made with premium skin-friendly materials.",
        isNew: true,
        isBestSeller: true
    },
    {
        id: 2,
        name: "Handmade Silk Scrunchie Set",
        price: 349,
        category: "Hair Accessories",
        subCategory: "Scrunchies",
        image: "https://i.etsystatic.com/23088012/r/il/1a4ee5/3123684262/il_570xN.3123684262_ikya.jpg",
        description: "A luxurious set of handmade silk scrunchies. Soft on your hair, preventing breakage and creasing while adding a touch of elegance to your hairstyles. Includes three versatile colors.",
        isNew: true
    },
    {
        id: 3,
        name: "Luxury Birthday Hamper",
        price: 2499,
        category: "Gift Hampers",
        subCategory: "Birthday Hampers",
        image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=600&q=80",
        description: "The perfect birthday gift. This premium hamper includes an artisan candle, rich chocolates, a personalized mug, and a delicate bracelet, all beautifully packed in a reusable wooden box.",
        isBestSeller: true
    },
    {
        id: 4,
        name: "Artsy Aesthetic A3 Poster",
        price: 499,
        category: "Wall Decor",
        subCategory: "Aesthetic Posters",
        image: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?auto=format&fit=crop&w=600&q=80",
        description: "Add vibe and personality to your room with this high-quality A3 artistic poster. Printed on 300 GSM matte paper for a premium non-reflective finish. Frame not included."
    },
    {
        id: 5,
        name: "Personalized Name Kada",
        price: 1599,
        category: "Customized Gifts",
        subCategory: "Personalized Jewellery",
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80",
        description: "A beautiful, custom-crafted kada featuring the name or word of your choice. Made with hypoallergenic stainless steel with a high-polish 18k gold plating. A truly unique and meaningful gift.",
        isNew: true,
        isBestSeller: true
    },
    {
        id: 6,
        name: "Daily Wear Pearl Earrings",
        price: 599,
        category: "Jewellery",
        subCategory: "Earrings",
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80",
        description: "Classic and timeless pearl earrings. Lightweight and designed for all-day comfort. The perfect accessory to bring a subtle touch of sophistication to your daily routine."
    },
    {
        id: 7,
        name: "Anime Fan Art Poster (A3)",
        price: 499,
        category: "Wall Decor",
        subCategory: "Anime Posters",
        image: "https://images.unsplash.com/photo-1618331835717-801e976710b2?auto=format&fit=crop&w=600&q=80",
        description: "A stunning piece of fan art celebrating popular anime culture. Crisp lines and vibrant colors printed on heavy museum-grade paper. Perfect for the ultimate anime enthusiast."
    },
    {
        id: 8,
        name: "Velvet Bow Claw Clip",
        price: 299,
        category: "Hair Accessories",
        subCategory: "Claw Clips",
        image: "https://images.unsplash.com/photo-1606103920295-9a091573f160?auto=format&fit=crop&w=600&q=80",
        description: "A chic and practical hair accessory. This durable claw clip features a soft velvet bow, securely holding your hair in place while elevating your casual look.",
        isNew: true
    },
    {
        id: 9,
        name: "Festival Combo Offer",
        price: 1899,
        category: "Combos",
        subCategory: "Festival Combos",
        image: "https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=600&q=80",
        description: "Celebrate the festive season with this curated combo! Includes an assortment of artisanal diyas, premium quality incense, and a pair of traditional earrings at a special discounted price.",
        isBestSeller: true
    }
];

let products = JSON.parse(localStorage.getItem('crafted_products')) || defaultProducts;
let categories = JSON.parse(localStorage.getItem('crafted_categories')) || ["Jewellery", "Hair Accessories", "Gift Hampers", "Wall Decor", "Customized Gifts", "Combos"];

// --- Customizer Defaults ---
const defaultSectionConfigs = {
    hero: {
        tagline: "Authenticity in every detail",
        title: "Elevate Your Home with <span>Artisan</span> Craft",
        desc: "Discover a curated collection of handmade pottery, jewelry, and home essentials crafted by local artisans with passion and precision.",
        bgImage: "https://tint.creativemarket.com/CJsSisyOCq1ILRxd3oM0rh-Ioo4eYB8WLw9YjyzXlj4/width:1820/height:1214/gravity:ce/rt:fill-down/el:1/preset:cm_watermark_retina/czM6Ly9maWxlcy5jcmVhdGl2ZW1hcmtldC5jb20vaW1hZ2VzL3NjcmVlbnNob3RzL3Byb2R1Y3RzLzcwNi83MDYwLzcwNjA4NzYvY2hsMWdudHlsNjNkbHd5eHNya2lwY3BubHVjbGhuYW9kdmt4cGNjZ3hkZmExYXhocWNlanRtZ3d0Zm93b3Rjcy1vLmpwZw?1710168926",
        btnBgColor: "#D4A373",
        btnTextColor: "#ffffff",
        bgColor: "#000000"
    },
    stats: {
        bgColor: "#1A1A1A",
        textColor: "#ffffff",
        item1Num: "100%",
        item1Label: "Handmade",
        item2Num: "50+",
        item2Label: "Artisans",
        item3Num: "Eco",
        item3Label: "Sustainable",
        item4Num: "India",
        item4Label: "Sourced"
    },
    arrivals: {
        title: "Newly Arrivals",
        desc: "Check out our latest, fresh-off-the-bench handcrafted designs. Available in very limited numbers.",
        bgColor: "#FCFBF9"
    },
    shop: {
        title: "Explore Collections",
        desc: "Our pieces are created in small batches to ensure quality and uniqueness. Find the perfect addition to your space.",
        bgColor: "#FCFBF9"
    },
    story: {
        tagline: "Since 2026",
        title: "The Soul Behind The Craft",
        desc1: "At Get Crafted, we believe that objects should have a soul. Every bowl, every candle, and every piece of jewelry in our collection is born from a human hand, not a machine.",
        desc2: "Our mission is to sustain traditional craftsmanship while providing modern designs that fit seamlessly into your contemporary lifestyle.",
        img: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=800&q=80",
        bgColor: "#EAE3DE"
    },
    contact: {
        title: "Get in Touch",
        desc: "Have questions about our artisan products or custom orders? Reach out and our team will be delighted to assist you.",
        address: "108 Artisan Alley, Craft Colony, Jaipur, India",
        phone: "+91 98765 43210",
        email: "hello@getcrafted.in",
        formTitle: "Write Us a Message",
        formDesc: "Fill out the form below and we will get back to you within 24 hours.",
        bgColor: "#EAE3DE"
    }
};

let sectionConfigs = JSON.parse(localStorage.getItem('crafted_section_configs')) || defaultSectionConfigs;

// --- Global State ---
let cart = JSON.parse(localStorage.getItem('crafted_cart')) || [];
let currentCategory = 'all';

// --- Selectors ---
const productsContainer = document.getElementById('products');
const cartCountEl = document.getElementById('cart-count');
const cartModal = document.getElementById('cart-modal');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalEl = document.getElementById('cart-total');
const mainHeader = document.getElementById('main-header');
const hamburger = document.getElementById('hamburger');
const navbar = document.querySelector('.navbar');
const toastContainer = document.getElementById('toast-container');
const searchOverlay = document.getElementById('search-overlay');
const searchInput = document.getElementById('search-input');
const closeSearchBtn = document.getElementById('close-search');
const contactForm = document.getElementById('contact-form');

// --- Admin Selectors ---
const adminBtn = document.getElementById('admin-btn');
const adminModal = document.getElementById('admin-modal');
const closeAdminBtn = document.getElementById('close-admin');
const adminLock = document.getElementById('admin-lock');
const adminDashboard = document.getElementById('admin-dashboard');
const adminPasscodeVal = document.getElementById('admin-passcode-input');
const adminVerifyBtn = document.getElementById('admin-verify-btn');
const adminErrorMsg = document.getElementById('admin-error-msg');

const adminTabBtns = document.querySelectorAll('.admin-tab-btn');
const adminTabContents = document.querySelectorAll('.admin-tab-content');

const adminAddProductForm = document.getElementById('admin-add-product-form');
const adminProdCategorySelect = document.getElementById('admin-prod-category');
const newCatNameInput = document.getElementById('new-cat-name');
const adminAddCatBtn = document.getElementById('admin-add-cat-btn');
const adminCategoriesList = document.getElementById('admin-categories-list');
const adminProductsList = document.getElementById('admin-products-list');

const toggleUrlBtn = document.getElementById('toggle-url-btn');
const toggleFileBtn = document.getElementById('toggle-file-btn');
const prodImgUrlGroup = document.getElementById('prod-img-url-group');
const prodImgFileGroup = document.getElementById('prod-img-file-group');

let currentImgSource = 'url';

// --- Customizer Selectors ---
const customizeSectionSelect = document.getElementById('customize-section-select');
const customizeFormsContainer = document.getElementById('customize-forms-container');

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    applySectionConfigurations();
    renderCategoryFilters();
    if (document.getElementById('products')) {
        renderProducts();
    }
    if (document.getElementById('new-arrivals-products')) {
        renderNewArrivals();
    }
    if (document.getElementById('product-details-container')) {
        renderProductDetails();
    }
    initScrollEffects();
    initRevealObserver();
    initEventListeners();
    updateCartCount();

    // Check for search query param on page load
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('search');
    if (searchQuery && document.getElementById('products')) {
        filterProductsBySearch(searchQuery);
        if (searchInput) {
            searchInput.value = searchQuery;
        }
        const shopSection = document.getElementById('shop');
        if (shopSection) {
            setTimeout(() => {
                shopSection.scrollIntoView({ behavior: 'smooth' });
            }, 300);
        }
    }
});

// --- Core Functions ---

function renderProducts(filter = 'all') {
    if (!productsContainer) return;

    let filteredProducts = products;
    if (filter !== 'all') {
        if (filter === 'New Arrivals') {
            filteredProducts = products.filter(p => p.isNew);
        } else if (filter === 'Best Sellers') {
            filteredProducts = products.filter(p => p.isBestSeller);
        } else {
            filteredProducts = products.filter(p => p.category === filter || p.subCategory === filter);
        }
    }

    productsContainer.innerHTML = filteredProducts.map(product => `
        <div class="product-card reveal">
            <div class="product-image-wrapper">
                <a href="product.html?id=${product.id}">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                </a>
                ${product.isNew ? '<span class="badge-new">NEW</span>' : ''}
                <div class="product-actions">
                    <button class="add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
                </div>
            </div>
            <div class="product-info">
                <span class="product-category">${product.category} &bull; ${product.subCategory}</span>
                <a href="product.html?id=${product.id}">
                    <h3 class="product-name">${product.name}</h3>
                </a>
                <p class="product-price">₹${product.price.toLocaleString()}</p>
            </div>
        </div>
    `).join('');

    // Refresh reveal observer for new elements
    initRevealObserver();
}

function renderNewArrivals() {
    const container = document.getElementById('new-arrivals-products');
    if (!container) return;

    const newArrivals = products.filter(p => p.isNew);

    container.innerHTML = newArrivals.map(product => `
        <div class="product-card reveal">
            <div class="product-image-wrapper">
                <a href="product.html?id=${product.id}">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                </a>
                <span class="badge-new">NEW</span>
                <div class="product-actions">
                    <button class="add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
                </div>
            </div>
            <div class="product-info">
                <span class="product-category">${product.category} &bull; ${product.subCategory}</span>
                <a href="product.html?id=${product.id}">
                    <h3 class="product-name">${product.name}</h3>
                </a>
                <p class="product-price">₹${product.price.toLocaleString()}</p>
            </div>
        </div>
    `).join('');

    initRevealObserver();
}

function renderProductDetails() {
    const container = document.getElementById('product-details-container');
    if (!container) return;

    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const product = products.find(p => p.id === productId);

    if (!product) {
        container.innerHTML = '<div style="padding: 100px 5%; text-align: center;"><h2>Product not found.</h2><a href="index.html" class="btn btn-primary" style="margin-top: 20px;">Return to Shop</a></div>';
        return;
    }

    container.innerHTML = `
        <div class="product-details-grid reveal">
            <div class="product-details-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-details-info">
                <div class="breadcrumbs">
                    <a href="index.html">Home</a> / <a href="index.html#shop">${product.category}</a> / <span>${product.subCategory}</span>
                </div>
                <h1 class="details-title">${product.name}</h1>
                <p class="details-price">₹${product.price.toLocaleString()}</p>
                <div class="details-description">
                    <p>${product.description}</p>
                </div>
                
                <div class="details-actions">
                    <button class="btn btn-primary add-to-cart-btn" data-id="${product.id}" style="width: 100%; padding: 1.2rem;">Add to Cart</button>
                </div>
                
                <div class="details-features">
                    <div class="feature-item"><span class="icon">✓</span> Premium Quality</div>
                    <div class="feature-item"><span class="icon">✓</span> Handcrafted with Love</div>
                    <div class="feature-item"><span class="icon">✓</span> Secure Checkout</div>
                </div>
            </div>
        </div>
    `;

    document.title = `${product.name} | Get Crafted`;
}

function initEventListeners() {
    // Add to Cart Logic
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart-btn')) {
            const btn = e.target;
            const id = parseInt(btn.dataset.id);
            handleAddToCartFlow(btn, id);
        }
    });

    document.getElementById('cart-btn').onclick = openCart;
    document.getElementById('close-cart').onclick = closeCart;

    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.onclick = handleCheckout;
    }

    cartModal.onclick = (e) => {
        if (e.target === cartModal) closeCart();
    };

    hamburger.onclick = () => {
        navbar.classList.toggle('active');
        hamburger.classList.toggle('open');
    };

    // Search Toggle listeners
    document.querySelectorAll('.search-toggle').forEach(btn => {
        btn.addEventListener('click', openSearch);
    });

    if (closeSearchBtn) {
        closeSearchBtn.addEventListener('click', closeSearch);
    }

    if (searchOverlay) {
        searchOverlay.addEventListener('click', (e) => {
            if (e.target === searchOverlay) closeSearch();
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value;
            if (document.getElementById('products')) {
                // index.html
                filterProductsBySearch(query);
                const shopSection = document.getElementById('shop');
                if (shopSection) {
                    shopSection.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });

        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const query = e.target.value.trim();
                if (!document.getElementById('products')) {
                    // product.html -> redirect to index.html with query
                    window.location.href = `index.html?search=${encodeURIComponent(query)}#shop`;
                } else {
                    // index.html -> close search overlay to see results
                    closeSearch();
                }
            }
        });
    }

    // Contact Form submission
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }

    // Customizer select event binding
    if (customizeSectionSelect) {
        customizeSectionSelect.onchange = (e) => {
            loadCustomizeForm(e.target.value);
        };
    }

    // Admin Dashboard event bindings
    if (adminBtn) {
        adminBtn.onclick = openAdminModal;
    }
    if (closeAdminBtn) {
        closeAdminBtn.onclick = closeAdminModal;
    }
    if (adminModal) {
        adminModal.onclick = (e) => {
            if (e.target === adminModal) closeAdminModal();
        };
    }
    if (adminVerifyBtn) {
        adminVerifyBtn.onclick = handleAdminVerify;
    }
    if (adminPasscodeVal) {
        adminPasscodeVal.onkeydown = (e) => {
            if (e.key === 'Enter') handleAdminVerify();
        };
    }

    if (adminTabBtns) {
        adminTabBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                adminTabBtns.forEach(b => b.classList.remove('active'));
                adminTabContents.forEach(c => c.classList.remove('active'));
                e.target.classList.add('active');
                const targetTab = document.getElementById(e.target.dataset.tab);
                if (targetTab) targetTab.classList.add('active');
            });
        });
    }

    if (toggleUrlBtn && toggleFileBtn) {
        toggleUrlBtn.onclick = () => {
            toggleUrlBtn.classList.add('active');
            toggleFileBtn.classList.remove('active');
            prodImgUrlGroup.style.display = 'block';
            prodImgFileGroup.style.display = 'none';
            currentImgSource = 'url';
            document.getElementById('admin-prod-img-url').setAttribute('required', 'true');
            document.getElementById('admin-prod-img-file').removeAttribute('required');
        };
        toggleFileBtn.onclick = () => {
            toggleFileBtn.classList.add('active');
            toggleUrlBtn.classList.remove('active');
            prodImgFileGroup.style.display = 'block';
            prodImgUrlGroup.style.display = 'none';
            currentImgSource = 'file';
            document.getElementById('admin-prod-img-file').setAttribute('required', 'true');
            document.getElementById('admin-prod-img-url').removeAttribute('required');
        };
    }

    if (adminAddCatBtn) {
        adminAddCatBtn.onclick = () => {
            const newCat = newCatNameInput.value.trim();
            if (!newCat) {
                showToast("Please enter a category name.");
                return;
            }
            if (categories.includes(newCat)) {
                showToast("Category already exists.");
                return;
            }
            categories.push(newCat);
            localStorage.setItem('crafted_categories', JSON.stringify(categories));
            newCatNameInput.value = '';
            
            populateAdminDropdowns();
            renderAdminCategories();
            renderCategoryFilters();
            showToast(`Category "${newCat}" added.`);
        };
    }

    if (adminAddProductForm) {
        adminAddProductForm.onsubmit = async (e) => {
            e.preventDefault();
            
            const name = document.getElementById('admin-prod-name').value.trim();
            const category = document.getElementById('admin-prod-category').value;
            const subCategory = document.getElementById('admin-prod-subcategory').value.trim() || category;
            const price = parseInt(document.getElementById('admin-prod-price').value);
            const description = document.getElementById('admin-prod-desc').value.trim();
            const isNew = document.getElementById('admin-prod-isnew').checked;
            const isBestSeller = document.getElementById('admin-prod-isbestseller').checked;

            let image = "";
            if (currentImgSource === 'url') {
                image = document.getElementById('admin-prod-img-url').value.trim();
                if (!image) {
                    showToast("Please enter an image URL.");
                    return;
                }
            } else {
                const fileInput = document.getElementById('admin-prod-img-file');
                if (fileInput.files.length === 0) {
                    showToast("Please select an image file.");
                    return;
                }
                try {
                    showToast("Processing image...");
                    image = await processUploadedFile(fileInput.files[0]);
                } catch (err) {
                    showToast("Error processing image.");
                    console.error(err);
                    return;
                }
            }

            const maxId = products.reduce((max, p) => p.id > max ? p.id : max, 0);
            const newProduct = {
                id: maxId + 1,
                name,
                price,
                category,
                subCategory,
                image,
                description,
                isNew,
                isBestSeller
            };

            products.push(newProduct);
            localStorage.setItem('crafted_products', JSON.stringify(products));

            showToast(`Product "${name}" published!`);
            adminAddProductForm.reset();
            if (toggleUrlBtn) toggleUrlBtn.click();

            if (document.getElementById('products')) {
                renderProducts(currentCategory);
            }
            if (document.getElementById('new-arrivals-products')) {
                renderNewArrivals();
            }
            renderAdminProductsList();
        };
    }
}

async function handleAddToCartFlow(btn, id) {
    const originalText = btn.textContent;
    btn.classList.add('adding');
    btn.textContent = 'Adding...';

    await new Promise(r => setTimeout(r, 600));

    addToCart(id);

    btn.classList.remove('adding');
    btn.classList.add('added');
    btn.innerHTML = '<span>&check; Added</span>';

    const product = products.find(p => p.id === id);
    showToast(`Added ${product.name} to cart`);

    const cartBtnIcon = document.getElementById('cart-btn');
    cartBtnIcon.classList.add('cart-animate');
    setTimeout(() => cartBtnIcon.classList.remove('cart-animate'), 500);

    setTimeout(() => {
        btn.classList.remove('added');
        btn.textContent = originalText;
    }, 2000);
}

function addToCart(productId) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.qty += 1;
    } else {
        const product = products.find(p => p.id === productId);
        cart.push({ ...product, qty: 1 });
    }
    localStorage.setItem('crafted_cart', JSON.stringify(cart));
    updateCartCount();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('crafted_cart', JSON.stringify(cart));
    updateCart();
    updateCartCount();
}

function handleCheckout() {
    if (cart.length === 0) {
        showToast("Your cart is empty!");
        return;
    }
    showToast("Order placed successfully! Thank you for shopping with Get Crafted.");
    cart = [];
    localStorage.setItem('crafted_cart', JSON.stringify(cart));
    updateCartCount();
    closeCart();
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCountEl.textContent = totalItems;
    cartCountEl.style.display = totalItems > 0 ? 'flex' : 'none';
}

function updateCart() {
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div style="padding: 2rem; opacity: 0.5; text-align: center;">Your cart is empty.</div>';
        cartTotalEl.textContent = '0';
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">₹${item.price.toLocaleString()} &times; ${item.qty}</div>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id})" style="font-size: 1.5rem; opacity: 0.4;">&times;</button>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    cartTotalEl.textContent = total.toLocaleString();
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
		<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4CAF50" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
		<span>${message}</span>
	`;
    toastContainer.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

function openCart() {
    updateCart();
    cartModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    cartModal.classList.remove('active');
    document.body.style.overflow = '';
}

function initScrollEffects() {
    const hasHero = document.querySelector('.hero');
    if (!hasHero) {
        mainHeader.classList.add('scrolled');
        return;
    }
    const handleScroll = () => {
        if (window.scrollY > 80) mainHeader.classList.add('scrolled');
        else mainHeader.classList.remove('scrolled');
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
}

function initRevealObserver() {
    const revealElements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('active');
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    revealElements.forEach(el => observer.observe(el));
}

// --- Search Functions ---
function openSearch() {
    if (searchOverlay) {
        searchOverlay.classList.add('active');
        if (searchInput) {
            searchInput.value = '';
            setTimeout(() => searchInput.focus(), 100);
        }
        document.body.style.overflow = 'hidden';
    }
}

function closeSearch() {
    if (searchOverlay) {
        searchOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function filterProductsBySearch(query) {
    if (!productsContainer) return;

    const lowerQuery = query.toLowerCase().trim();

    // Update filter buttons styling
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    if (lowerQuery === '') {
        const allBtn = document.querySelector('.filter-btn[data-category="all"]');
        if (allBtn) allBtn.classList.add('active');
    }

    const filteredProducts = products.filter(product => {
        return product.name.toLowerCase().includes(lowerQuery) ||
            product.category.toLowerCase().includes(lowerQuery) ||
            product.subCategory.toLowerCase().includes(lowerQuery) ||
            product.description.toLowerCase().includes(lowerQuery);
    });

    if (filteredProducts.length === 0) {
        productsContainer.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 2rem; color: #888;">
                <p style="font-size: 1.2rem; margin-bottom: 0.5rem; font-weight: 500;">No products found for "${query}"</p>
                <p style="font-size: 0.95rem; opacity: 0.7;">Try searching for other keywords like "necklace", "scrunchie", or "poster"</p>
            </div>
        `;
        return;
    }

    productsContainer.innerHTML = filteredProducts.map(product => `
        <div class="product-card reveal">
            <div class="product-image-wrapper">
                <a href="product.html?id=${product.id}">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                </a>
                ${product.isNew ? '<span class="badge-new">NEW</span>' : ''}
                <div class="product-actions">
                    <button class="add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
                </div>
            </div>
            <div class="product-info">
                <span class="product-category">${product.category} &bull; ${product.subCategory}</span>
                <a href="product.html?id=${product.id}">
                    <h3 class="product-name">${product.name}</h3>
                </a>
                <p class="product-price">₹${product.price.toLocaleString()}</p>
            </div>
        </div>
    `).join('');

    initRevealObserver();
}

// --- Contact Form Functions ---
function handleContactSubmit(e) {
    e.preventDefault();
    const nameEl = document.getElementById('contact-name');
    const name = nameEl ? nameEl.value.trim() : 'there';
    showToast(`Thank you, ${name}! Your message has been received. We will get back to you shortly.`);
    if (contactForm) {
        contactForm.reset();
    }
}

// --- Admin Panel Functions ---

function openAdminModal() {
    if (adminPasscodeVal) {
        adminPasscodeVal.value = '';
    }
    if (adminErrorMsg) {
        adminErrorMsg.style.display = 'none';
    }
    if (adminLock) {
        adminLock.style.display = 'flex';
    }
    if (adminDashboard) {
        adminDashboard.style.display = 'none';
    }
    if (adminModal) {
        adminModal.classList.add('active');
    }
    document.body.style.overflow = 'hidden';
}

function closeAdminModal() {
    if (adminModal) {
        adminModal.classList.remove('active');
    }
    document.body.style.overflow = '';
}

function handleAdminVerify() {
    if (!adminPasscodeVal) return;
    if (adminPasscodeVal.value === '0000') {
        if (adminLock) adminLock.style.display = 'none';
        if (adminDashboard) adminDashboard.style.display = 'flex';
        populateAdminDropdowns();
        renderAdminCategories();
        renderAdminProductsList();

        // Initialize customizer form to hero section by default
        if (customizeSectionSelect) {
            customizeSectionSelect.value = 'hero';
        }
        loadCustomizeForm('hero');
    } else {
        if (adminErrorMsg) adminErrorMsg.style.display = 'block';
        adminPasscodeVal.value = '';
        adminPasscodeVal.focus();
    }
}

function populateAdminDropdowns() {
    if (!adminProdCategorySelect) return;
    adminProdCategorySelect.innerHTML = categories.map(cat => `
        <option value="${cat}">${cat}</option>
    `).join('');
}

function renderAdminCategories() {
    if (!adminCategoriesList) return;
    adminCategoriesList.innerHTML = categories.map(cat => `
        <div class="admin-category-item">
            <span class="admin-category-name">${cat}</span>
            <button class="admin-delete-btn" onclick="deleteCategory('${cat.replace(/'/g, "\\'")}')" title="Delete Category">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
            </button>
        </div>
    `).join('');
}

window.deleteCategory = function(catName) {
    if (confirm(`Are you sure you want to delete the category "${catName}"? This will not delete products in this category, but the category filter will be removed.`)) {
        categories = categories.filter(c => c !== catName);
        localStorage.setItem('crafted_categories', JSON.stringify(categories));
        
        populateAdminDropdowns();
        renderAdminCategories();
        renderCategoryFilters();
        showToast(`Category "${catName}" deleted.`);
    }
};

function renderAdminProductsList() {
    if (!adminProductsList) return;
    adminProductsList.innerHTML = products.map(product => `
        <div class="admin-item-row">
            <img src="${product.image}" alt="${product.name}" class="admin-item-thumbnail">
            <div class="admin-item-details">
                <div class="admin-item-name">${product.name}</div>
                <div class="admin-item-meta">${product.category} &bull; ₹${product.price.toLocaleString()}</div>
            </div>
            <button class="admin-delete-btn" onclick="deleteProduct(${product.id})" title="Delete Product">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
            </button>
        </div>
    `).join('');
}

window.deleteProduct = function(id) {
    const prod = products.find(p => p.id === id);
    if (!prod) return;
    if (confirm(`Are you sure you want to delete "${prod.name}"?`)) {
        products = products.filter(p => p.id !== id);
        localStorage.setItem('crafted_products', JSON.stringify(products));
        
        renderAdminProductsList();
        
        // Re-render shop products
        if (document.getElementById('products')) {
            renderProducts(currentCategory);
        }
        if (document.getElementById('new-arrivals-products')) {
            renderNewArrivals();
        }
        showToast(`Deleted "${prod.name}"`);
    }
};

function renderCategoryFilters() {
    const filtersContainer = document.querySelector('.collection-filters');
    if (!filtersContainer) return;

    let filterButtonsHTML = `<button class="filter-btn active" data-category="all">All Items</button>`;
    
    categories.forEach(cat => {
        filterButtonsHTML += `<button class="filter-btn" data-category="${cat}">${cat}</button>`;
    });

    filterButtonsHTML += `
        <button class="filter-btn" data-category="New Arrivals">New Arrivals</button>
        <button class="filter-btn" data-category="Best Sellers">Best Sellers</button>
    `;

    filtersContainer.innerHTML = filterButtonsHTML;

    // Re-bind category filter events
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            const category = e.target.dataset.category;
            currentCategory = category;
            renderProducts(category);
        });
    });
}

function processUploadedFile(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = function(event) {
            const img = new Image();
            img.onload = function() {
                const canvas = document.createElement('canvas');
                const MAX_WIDTH = 450;
                const MAX_HEIGHT = 450;
                let width = img.width;
                let height = img.height;

                if (width > height) {
                    if (width > MAX_WIDTH) {
                        height *= MAX_WIDTH / width;
                        width = MAX_WIDTH;
                    }
                } else {
                    if (height > MAX_HEIGHT) {
                        width *= MAX_HEIGHT / height;
                        height = MAX_HEIGHT;
                    }
                }

                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);

                // Compress to JPEG with 0.75 quality to save space in localStorage
                const dataUrl = canvas.toDataURL('image/jpeg', 0.75);
                resolve(dataUrl);
            };
            img.onerror = () => reject("Failed to load image element.");
            img.src = event.target.result;
        };
        reader.onerror = () => reject("Failed to read file.");
        reader.readAsDataURL(file);
    });
}

function applySectionConfigurations() {
    // 1. Hero
    const heroSection = document.querySelector('.hero');
    const heroTagline = document.querySelector('.hero-tagline');
    const heroTitle = document.querySelector('.hero-title');
    const heroDesc = document.querySelector('.hero-desc');
    const heroBgImg = document.querySelector('.hero-background img');
    const heroBtnPrimary = document.querySelector('.hero .btn-primary');

    if (heroSection) heroSection.style.backgroundColor = sectionConfigs.hero.bgColor || '#000000';
    if (heroTagline) heroTagline.textContent = sectionConfigs.hero.tagline;
    if (heroTitle) heroTitle.innerHTML = sectionConfigs.hero.title;
    if (heroDesc) heroDesc.textContent = sectionConfigs.hero.desc;
    if (heroBgImg) heroBgImg.src = sectionConfigs.hero.bgImage;
    if (heroBtnPrimary) {
        heroBtnPrimary.style.backgroundColor = sectionConfigs.hero.btnBgColor;
        heroBtnPrimary.style.borderColor = sectionConfigs.hero.btnBgColor;
        heroBtnPrimary.style.color = sectionConfigs.hero.btnTextColor;
    }

    // 2. Brand Stats
    const statsSection = document.querySelector('.brand-stats');
    if (statsSection) {
        statsSection.style.backgroundColor = sectionConfigs.stats.bgColor;
        statsSection.style.color = sectionConfigs.stats.textColor;
        
        const statItems = statsSection.querySelectorAll('.stat-item');
        if (statItems.length === 4) {
            statItems[0].querySelector('.stat-number').textContent = sectionConfigs.stats.item1Num;
            statItems[0].querySelector('.stat-label').textContent = sectionConfigs.stats.item1Label;

            statItems[1].querySelector('.stat-number').textContent = sectionConfigs.stats.item2Num;
            statItems[1].querySelector('.stat-label').textContent = sectionConfigs.stats.item2Label;

            statItems[2].querySelector('.stat-number').textContent = sectionConfigs.stats.item3Num;
            statItems[2].querySelector('.stat-label').textContent = sectionConfigs.stats.item3Label;

            statItems[3].querySelector('.stat-number').textContent = sectionConfigs.stats.item4Num;
            statItems[3].querySelector('.stat-label').textContent = sectionConfigs.stats.item4Label;
        }
    }

    // 3. Newly Arrivals
    const arrivalsSection = document.getElementById('newly-arrivals');
    if (arrivalsSection) {
        arrivalsSection.style.backgroundColor = sectionConfigs.arrivals.bgColor || '#FCFBF9';
        const title = arrivalsSection.querySelector('h2');
        const desc = arrivalsSection.querySelector('p');
        if (title) title.textContent = sectionConfigs.arrivals.title;
        if (desc) desc.textContent = sectionConfigs.arrivals.desc;
    }

    // 4. Explore Collections
    const shopHeader = document.getElementById('shop');
    const shopSection = document.querySelector('.shop-section');
    if (shopHeader) {
        shopHeader.style.backgroundColor = sectionConfigs.shop.bgColor || '#FCFBF9';
        const title = shopHeader.querySelector('h2');
        const desc = shopHeader.querySelector('p');
        if (title) title.textContent = sectionConfigs.shop.title;
        if (desc) desc.textContent = sectionConfigs.shop.desc;
    }
    if (shopSection) {
        shopSection.style.backgroundColor = sectionConfigs.shop.bgColor || '#FCFBF9';
    }

    // 5. Story Section
    const storySection = document.getElementById('about');
    if (storySection) {
        storySection.style.backgroundColor = sectionConfigs.story.bgColor || '#EAE3DE';
        const tagline = storySection.querySelector('.hero-tagline');
        const title = storySection.querySelector('h2');
        const paragraphs = storySection.querySelectorAll('.story-content p');
        const img = storySection.querySelector('.story-image img');

        if (tagline) tagline.textContent = sectionConfigs.story.tagline;
        if (title) title.textContent = sectionConfigs.story.title;
        if (paragraphs.length >= 2) {
            paragraphs[0].textContent = sectionConfigs.story.desc1;
            paragraphs[1].textContent = sectionConfigs.story.desc2;
        }
        if (img) img.src = sectionConfigs.story.img;
    }

    // 6. Contact Section
    const contactSection = document.getElementById('contact');
    if (contactSection) {
        contactSection.style.backgroundColor = sectionConfigs.contact.bgColor || '#EAE3DE';
        const cardTitle = contactSection.querySelector('.contact-info-card h2');
        const cardDesc = contactSection.querySelector('.contact-info-card p');
        const details = contactSection.querySelectorAll('.contact-detail-item span');
        const formTitle = contactSection.querySelector('.contact-form-wrapper h3');
        const formDesc = contactSection.querySelector('.contact-form-wrapper p');

        if (cardTitle) cardTitle.textContent = sectionConfigs.contact.title;
        if (cardDesc) cardDesc.textContent = sectionConfigs.contact.desc;
        if (details.length >= 3) {
            details[0].textContent = sectionConfigs.contact.address;
            details[1].textContent = sectionConfigs.contact.phone;
            details[2].textContent = sectionConfigs.contact.email;
        }
        if (formTitle) formTitle.textContent = sectionConfigs.contact.formTitle;
        if (formDesc) formDesc.textContent = sectionConfigs.contact.formDesc;
    }
}

let customizerImgSource = 'url';

function loadCustomizeForm(sectionName) {
    if (!customizeFormsContainer) return;
    
    const config = sectionConfigs[sectionName];
    let formHTML = '';

    if (sectionName === 'hero') {
        formHTML = `
            <form id="customizer-hero-form" class="admin-form">
                <div class="admin-form-group">
                    <label for="hero-tag-input">Tagline</label>
                    <input type="text" id="hero-tag-input" value="${config.tagline.replace(/"/g, '&quot;')}" required>
                </div>
                <div class="admin-form-group">
                    <label for="hero-title-input">Title (HTML Spans allowed)</label>
                    <input type="text" id="hero-title-input" value="${config.title.replace(/"/g, '&quot;')}" required>
                </div>
                <div class="admin-form-group">
                    <label for="hero-desc-input">Description</label>
                    <textarea id="hero-desc-input" required>${config.desc}</textarea>
                </div>
                
                <div class="admin-form-row">
                    <div class="admin-form-group">
                        <label>Background Image</label>
                        <div class="admin-img-source-toggle" id="cust-hero-toggle">
                            <button type="button" class="admin-toggle-btn active" id="cust-hero-url-btn">URL Link</button>
                            <button type="button" class="admin-toggle-btn" id="cust-hero-file-btn">Upload</button>
                        </div>
                    </div>
                    <div class="admin-form-group" id="cust-hero-url-group">
                        <label for="hero-img-url">Image URL</label>
                        <input type="text" id="hero-img-url" value="${config.bgImage.replace(/"/g, '&quot;')}" required>
                    </div>
                    <div class="admin-form-group" id="cust-hero-file-group" style="display: none;">
                        <label for="hero-img-file">Upload Image</label>
                        <input type="file" id="hero-img-file" accept="image/*">
                    </div>
                </div>

                <div class="admin-form-row">
                    <div class="admin-form-group">
                        <label>Button Background</label>
                        <div class="admin-color-picker-wrapper">
                            <input type="color" id="hero-btn-bg" value="${config.btnBgColor}">
                            <span class="admin-color-picker-label">${config.btnBgColor}</span>
                        </div>
                    </div>
                    <div class="admin-form-group">
                        <label>Button Text Color</label>
                        <div class="admin-color-picker-wrapper">
                            <input type="color" id="hero-btn-text" value="${config.btnTextColor}">
                            <span class="admin-color-picker-label">${config.btnTextColor}</span>
                        </div>
                    </div>
                </div>

                <div class="admin-form-group">
                    <label>Section Background Color</label>
                    <div class="admin-color-picker-wrapper">
                        <input type="color" id="hero-bg-color" value="${config.bgColor || '#000000'}">
                        <span class="admin-color-picker-label">${config.bgColor || '#000000'}</span>
                    </div>
                </div>

                <div style="display: flex; gap: 15px; margin-top: 10px;">
                    <button type="submit" class="btn btn-primary" style="flex: 1; padding: 12px 0;">Apply Changes</button>
                    <button type="button" class="btn btn-secondary" onclick="resetSection('hero')" style="padding: 12px 20px; border-color: #d9534f; color: #d9534f;">Reset</button>
                </div>
            </form>
        `;
    } else if (sectionName === 'stats') {
        formHTML = `
            <form id="customizer-stats-form" class="admin-form">
                <div class="admin-form-row">
                    <div class="admin-form-group">
                        <label>Background Color</label>
                        <div class="admin-color-picker-wrapper">
                            <input type="color" id="stats-bg-color" value="${config.bgColor}">
                            <span class="admin-color-picker-label">${config.bgColor}</span>
                        </div>
                    </div>
                    <div class="admin-form-group">
                        <label>Text Color</label>
                        <div class="admin-color-picker-wrapper">
                            <input type="color" id="stats-text-color" value="${config.textColor}">
                            <span class="admin-color-picker-label">${config.textColor}</span>
                        </div>
                    </div>
                </div>

                <div style="font-weight: 600; margin-top: 10px; font-size: 0.85rem; text-transform: uppercase; color: #555;">Stat Items</div>
                
                <div class="admin-form-row">
                    <div class="admin-form-group">
                        <label for="stat-1-num">Stat 1 Value</label>
                        <input type="text" id="stat-1-num" value="${config.item1Num}" required>
                    </div>
                    <div class="admin-form-group">
                        <label Dyn-label for="stat-1-lbl">Stat 1 Label</label>
                        <input type="text" id="stat-1-lbl" value="${config.item1Label}" required>
                    </div>
                </div>

                <div class="admin-form-row">
                    <div class="admin-form-group">
                        <label for="stat-2-num">Stat 2 Value</label>
                        <input type="text" id="stat-2-num" value="${config.item2Num}" required>
                    </div>
                    <div class="admin-form-group">
                        <label for="stat-2-lbl">Stat 2 Label</label>
                        <input type="text" id="stat-2-lbl" value="${config.item2Label}" required>
                    </div>
                </div>

                <div class="admin-form-row">
                    <div class="admin-form-group">
                        <label for="stat-3-num">Stat 3 Value</label>
                        <input type="text" id="stat-3-num" value="${config.item3Num}" required>
                    </div>
                    <div class="admin-form-group">
                        <label for="stat-3-lbl">Stat 3 Label</label>
                        <input type="text" id="stat-3-lbl" value="${config.item3Label}" required>
                    </div>
                </div>

                <div class="admin-form-row">
                    <div class="admin-form-group">
                        <label for="stat-4-num">Stat 4 Value</label>
                        <input type="text" id="stat-4-num" value="${config.item4Num}" required>
                    </div>
                    <div class="admin-form-group">
                        <label for="stat-4-lbl">Stat 4 Label</label>
                        <input type="text" id="stat-4-lbl" value="${config.item4Label}" required>
                    </div>
                </div>

                <div style="display: flex; gap: 15px; margin-top: 10px;">
                    <button type="submit" class="btn btn-primary" style="flex: 1; padding: 12px 0;">Apply Changes</button>
                    <button type="button" class="btn btn-secondary" onclick="resetSection('stats')" style="padding: 12px 20px; border-color: #d9534f; color: #d9534f;">Reset</button>
                </div>
            </form>
        `;
    } else if (sectionName === 'arrivals') {
        formHTML = `
            <form id="customizer-arrivals-form" class="admin-form">
                <div class="admin-form-group">
                    <label for="arr-title-input">Section Title</label>
                    <input type="text" id="arr-title-input" value="${config.title.replace(/"/g, '&quot;')}" required>
                </div>
                <div class="admin-form-group">
                    <label for="arr-desc-input">Description</label>
                    <textarea id="arr-desc-input" required>${config.desc}</textarea>
                </div>
                <div class="admin-form-group">
                    <label>Section Background Color</label>
                    <div class="admin-color-picker-wrapper">
                        <input type="color" id="arr-bg-color" value="${config.bgColor || '#FCFBF9'}">
                        <span class="admin-color-picker-label">${config.bgColor || '#FCFBF9'}</span>
                    </div>
                </div>
                <div style="display: flex; gap: 15px; margin-top: 10px;">
                    <button type="submit" class="btn btn-primary" style="flex: 1; padding: 12px 0;">Apply Changes</button>
                    <button type="button" class="btn btn-secondary" onclick="resetSection('arrivals')" style="padding: 12px 20px; border-color: #d9534f; color: #d9534f;">Reset</button>
                </div>
            </form>
        `;
    } else if (sectionName === 'shop') {
        formHTML = `
            <form id="customizer-shop-form" class="admin-form">
                <div class="admin-form-group">
                    <label for="shop-title-input">Section Title</label>
                    <input type="text" id="shop-title-input" value="${config.title.replace(/"/g, '&quot;')}" required>
                </div>
                <div class="admin-form-group">
                    <label for="shop-desc-input">Description</label>
                    <textarea id="shop-desc-input" required>${config.desc}</textarea>
                </div>
                <div class="admin-form-group">
                    <label>Section Background Color</label>
                    <div class="admin-color-picker-wrapper">
                        <input type="color" id="shop-bg-color" value="${config.bgColor || '#FCFBF9'}">
                        <span class="admin-color-picker-label">${config.bgColor || '#FCFBF9'}</span>
                    </div>
                </div>
                <div style="display: flex; gap: 15px; margin-top: 10px;">
                    <button type="submit" class="btn btn-primary" style="flex: 1; padding: 12px 0;">Apply Changes</button>
                    <button type="button" class="btn btn-secondary" onclick="resetSection('shop')" style="padding: 12px 20px; border-color: #d9534f; color: #d9534f;">Reset</button>
                </div>
            </form>
        `;
    } else if (sectionName === 'story') {
        formHTML = `
            <form id="customizer-story-form" class="admin-form">
                <div class="admin-form-group">
                    <label for="story-tag-input">Tagline</label>
                    <input type="text" id="story-tag-input" value="${config.tagline.replace(/"/g, '&quot;')}" required>
                </div>
                <div class="admin-form-group">
                    <label for="story-title-input">Section Title</label>
                    <input type="text" id="story-title-input" value="${config.title.replace(/"/g, '&quot;')}" required>
                </div>
                <div class="admin-form-group">
                    <label for="story-desc1-input">Description Paragraph 1</label>
                    <textarea id="story-desc1-input" required>${config.desc1}</textarea>
                </div>
                <div class="admin-form-group">
                    <label for="story-desc2-input">Description Paragraph 2</label>
                    <textarea id="story-desc2-input" required>${config.desc2}</textarea>
                </div>

                <div class="admin-form-row">
                    <div class="admin-form-group">
                        <label>Side Image</label>
                        <div class="admin-img-source-toggle" id="cust-story-toggle">
                            <button type="button" class="admin-toggle-btn active" id="cust-story-url-btn">URL Link</button>
                            <button type="button" class="admin-toggle-btn" id="cust-story-file-btn">Upload</button>
                        </div>
                    </div>
                    <div class="admin-form-group" id="cust-story-url-group">
                        <label for="story-img-url">Image URL</label>
                        <input type="text" id="story-img-url" value="${config.img.replace(/"/g, '&quot;')}" required>
                    </div>
                    <div class="admin-form-group" id="cust-story-file-group" style="display: none;">
                        <label for="story-img-file">Upload Image</label>
                        <input type="file" id="story-img-file" accept="image/*">
                    </div>
                </div>

                <div class="admin-form-group">
                    <label>Section Background Color</label>
                    <div class="admin-color-picker-wrapper">
                        <input type="color" id="story-bg-color" value="${config.bgColor || '#EAE3DE'}">
                        <span class="admin-color-picker-label">${config.bgColor || '#EAE3DE'}</span>
                    </div>
                </div>

                <div style="display: flex; gap: 15px; margin-top: 10px;">
                    <button type="submit" class="btn btn-primary" style="flex: 1; padding: 12px 0;">Apply Changes</button>
                    <button type="button" class="btn btn-secondary" onclick="resetSection('story')" style="padding: 12px 20px; border-color: #d9534f; color: #d9534f;">Reset</button>
                </div>
            </form>
        `;
    } else if (sectionName === 'contact') {
        formHTML = `
            <form id="customizer-contact-form" class="admin-form">
                <div class="admin-form-group">
                    <label for="cont-title-input">Card Title</label>
                    <input type="text" id="cont-title-input" value="${config.title.replace(/"/g, '&quot;')}" required>
                </div>
                <div class="admin-form-group">
                    <label for="cont-desc-input">Card Description</label>
                    <textarea id="cont-desc-input" required>${config.desc}</textarea>
                </div>
                <div class="admin-form-group">
                    <label for="cont-addr-input">Address</label>
                    <input type="text" id="cont-addr-input" value="${config.address.replace(/"/g, '&quot;')}" required>
                </div>
                <div class="admin-form-row">
                    <div class="admin-form-group">
                        <label for="cont-phone-input">Phone Number</label>
                        <input type="text" id="cont-phone-input" value="${config.phone.replace(/"/g, '&quot;')}" required>
                    </div>
                    <div class="admin-form-group">
                        <label for="cont-email-input">Email Address</label>
                        <input type="text" id="cont-email-input" value="${config.email.replace(/"/g, '&quot;')}" required>
                    </div>
                </div>
                <div class="admin-form-group" style="margin-top: 10px; border-top: 1px solid var(--color-sand); padding-top: 15px;">
                    <label for="cont-form-title-input">Form Title</label>
                    <input type="text" id="cont-form-title-input" value="${config.formTitle.replace(/"/g, '&quot;')}" required>
                </div>
                <div class="admin-form-group">
                    <label for="cont-form-desc-input">Form Description</label>
                    <textarea id="cont-form-desc-input" required>${config.formDesc}</textarea>
                </div>

                <div class="admin-form-group">
                    <label>Section Background Color</label>
                    <div class="admin-color-picker-wrapper">
                        <input type="color" id="contact-bg-color" value="${config.bgColor || '#EAE3DE'}">
                        <span class="admin-color-picker-label">${config.bgColor || '#EAE3DE'}</span>
                    </div>
                </div>

                <div style="display: flex; gap: 15px; margin-top: 10px;">
                    <button type="submit" class="btn btn-primary" style="flex: 1; padding: 12px 0;">Apply Changes</button>
                    <button type="button" class="btn btn-secondary" onclick="resetSection('contact')" style="padding: 12px 20px; border-color: #d9534f; color: #d9534f;">Reset</button>
                </div>
            </form>
        `;
    }

    customizeFormsContainer.innerHTML = formHTML;

    // Bind color picker labels updates
    customizeFormsContainer.querySelectorAll('input[type="color"]').forEach(picker => {
        picker.oninput = (e) => {
            const label = e.target.nextElementSibling;
            if (label) label.textContent = e.target.value.toUpperCase();
        };
    });

    // Bind URL vs File upload toggles for Hero & Story sections
    customizerImgSource = 'url';
    if (sectionName === 'hero') {
        const urlBtn = document.getElementById('cust-hero-url-btn');
        const fileBtn = document.getElementById('cust-hero-file-btn');
        const urlGroup = document.getElementById('cust-hero-url-group');
        const fileGroup = document.getElementById('cust-hero-file-group');

        if (urlBtn && fileBtn) {
            urlBtn.onclick = () => {
                urlBtn.classList.add('active');
                fileBtn.classList.remove('active');
                urlGroup.style.display = 'block';
                fileGroup.style.display = 'none';
                customizerImgSource = 'url';
                document.getElementById('hero-img-url').setAttribute('required', 'true');
            };
            fileBtn.onclick = () => {
                fileBtn.classList.add('active');
                urlBtn.classList.remove('active');
                fileGroup.style.display = 'block';
                urlGroup.style.display = 'none';
                customizerImgSource = 'file';
                document.getElementById('hero-img-url').removeAttribute('required');
            };
        }
    } else if (sectionName === 'story') {
        const urlBtn = document.getElementById('cust-story-url-btn');
        const fileBtn = document.getElementById('cust-story-file-btn');
        const urlGroup = document.getElementById('cust-story-url-group');
        const fileGroup = document.getElementById('cust-story-file-group');

        if (urlBtn && fileBtn) {
            urlBtn.onclick = () => {
                urlBtn.classList.add('active');
                fileBtn.classList.remove('active');
                urlGroup.style.display = 'block';
                fileGroup.style.display = 'none';
                customizerImgSource = 'url';
                document.getElementById('story-img-url').setAttribute('required', 'true');
            };
            fileBtn.onclick = () => {
                fileBtn.classList.add('active');
                urlBtn.classList.remove('active');
                fileGroup.style.display = 'block';
                urlGroup.style.display = 'none';
                customizerImgSource = 'file';
                document.getElementById('story-img-url').removeAttribute('required');
            };
        }
    }

    // Bind form submit
    const currentForm = customizeFormsContainer.querySelector('form');
    if (currentForm) {
        currentForm.onsubmit = async (e) => {
            e.preventDefault();
            
            if (sectionName === 'hero') {
                let bgImage = sectionConfigs.hero.bgImage;
                if (customizerImgSource === 'url') {
                    bgImage = document.getElementById('hero-img-url').value.trim();
                } else {
                    const fileInput = document.getElementById('hero-img-file');
                    if (fileInput.files.length > 0) {
                        try {
                            showToast("Processing image...");
                            bgImage = await processUploadedFile(fileInput.files[0]);
                        } catch (err) {
                            showToast("Error processing image.");
                            console.error(err);
                            return;
                        }
                    }
                }

                sectionConfigs.hero = {
                    tagline: document.getElementById('hero-tag-input').value.trim(),
                    title: document.getElementById('hero-title-input').value.trim(),
                    desc: document.getElementById('hero-desc-input').value.trim(),
                    bgImage: bgImage,
                    btnBgColor: document.getElementById('hero-btn-bg').value,
                    btnTextColor: document.getElementById('hero-btn-text').value,
                    bgColor: document.getElementById('hero-bg-color').value
                };
            } else if (sectionName === 'stats') {
                sectionConfigs.stats = {
                    bgColor: document.getElementById('stats-bg-color').value,
                    textColor: document.getElementById('stats-text-color').value,
                    item1Num: document.getElementById('stat-1-num').value.trim(),
                    item1Label: document.getElementById('stat-1-lbl').value.trim(),
                    item2Num: document.getElementById('stat-2-num').value.trim(),
                    item2Label: document.getElementById('stat-2-lbl').value.trim(),
                    item3Num: document.getElementById('stat-3-num').value.trim(),
                    item3Label: document.getElementById('stat-3-lbl').value.trim(),
                    item4Num: document.getElementById('stat-4-num').value.trim(),
                    item4Label: document.getElementById('stat-4-lbl').value.trim()
                };
            } else if (sectionName === 'arrivals') {
                sectionConfigs.arrivals = {
                    title: document.getElementById('arr-title-input').value.trim(),
                    desc: document.getElementById('arr-desc-input').value.trim(),
                    bgColor: document.getElementById('arr-bg-color').value
                };
            } else if (sectionName === 'shop') {
                sectionConfigs.shop = {
                    title: document.getElementById('shop-title-input').value.trim(),
                    desc: document.getElementById('shop-desc-input').value.trim(),
                    bgColor: document.getElementById('shop-bg-color').value
                };
            } else if (sectionName === 'story') {
                let sideImg = sectionConfigs.story.img;
                if (customizerImgSource === 'url') {
                    sideImg = document.getElementById('story-img-url').value.trim();
                } else {
                    const fileInput = document.getElementById('story-img-file');
                    if (fileInput.files.length > 0) {
                        try {
                            showToast("Processing image...");
                            sideImg = await processUploadedFile(fileInput.files[0]);
                        } catch (err) {
                            showToast("Error processing image.");
                            console.error(err);
                            return;
                        }
                    }
                }

                sectionConfigs.story = {
                    tagline: document.getElementById('story-tag-input').value.trim(),
                    title: document.getElementById('story-title-input').value.trim(),
                    desc1: document.getElementById('story-desc1-input').value.trim(),
                    desc2: document.getElementById('story-desc2-input').value.trim(),
                    img: sideImg,
                    bgColor: document.getElementById('story-bg-color').value
                };
            } else if (sectionName === 'contact') {
                sectionConfigs.contact = {
                    title: document.getElementById('cont-title-input').value.trim(),
                    desc: document.getElementById('cont-desc-input').value.trim(),
                    address: document.getElementById('cont-addr-input').value.trim(),
                    phone: document.getElementById('cont-phone-input').value.trim(),
                    email: document.getElementById('cont-email-input').value.trim(),
                    formTitle: document.getElementById('cont-form-title-input').value.trim(),
                    formDesc: document.getElementById('cont-form-desc-input').value.trim(),
                    bgColor: document.getElementById('contact-bg-color').value
                };
            }

            localStorage.setItem('crafted_section_configs', JSON.stringify(sectionConfigs));
            applySectionConfigurations();
            showToast("Section changes applied!");
        };
    }
}

window.resetSection = function(sectionName) {
    if (confirm(`Are you sure you want to reset the ${sectionName} section back to its original default settings?`)) {
        sectionConfigs[sectionName] = JSON.parse(JSON.stringify(defaultSectionConfigs[sectionName]));
        localStorage.setItem('crafted_section_configs', JSON.stringify(sectionConfigs));
        
        applySectionConfigurations();
        loadCustomizeForm(sectionName);
        showToast("Section reset to default.");
    }
};
