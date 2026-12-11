/* ============================================================
   L'HÉRITAGE SUCRÉ — SCRIPT.JS (BẢN FULL 6 TRANG)
   ============================================================ */

// ─── BÁNH NGỌT ───
const dataSweet = [
    { id: 1, name: "Bánh kem dâu tây", price: 120000, img: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=600&auto=format&fit=crop", sold: 150 },
    { id: 2, name: "Bánh socola thượng hạng", price: 150000, img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=600&auto=format&fit=crop", sold: 500 },
    { id: 3, name: "Bánh croissant bơ", price: 45000, img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=600&auto=format&fit=crop", sold: 600 },
    { id: 4, name: "Bánh Red Velvet", price: 140000, img: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?q=80&w=600&auto=format&fit=crop", sold: 120 },
    { id: 5, name: "Bánh Tiramisu", price: 145000, img: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?q=80&w=600&auto=format&fit=crop", sold: 450 },
    { id: 6, name: "Bánh Matcha", price: 130000, img: "https://images.unsplash.com/photo-1515037893149-de7f840978e2?q=80&w=600&auto=format&fit=crop", sold: 80 },
    { id: 7, name: "Bánh Mousse Chanh Dây", price: 110000, img: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?q=80&w=600&auto=format&fit=crop", sold: 95 },
    { id: 8, name: "Cupcake Coco", price: 35000, img: "https://images.unsplash.com/photo-1612203985729-70726954388c?q=80&w=600&auto=format&fit=crop", sold: 700 },
];

// ─── BÁNH MẶN ───
const dataSavory = [
    { id: 101, name: "Bông lan trứng muối", price: 35000, img: "hinh/banhman/bonglantrungmuoi.jpg", sold: 300 },
    { id: 102, name: "Tacos bò Mexico", price: 25000, img: "hinh/banhman/tacos.jpg", sold: 450 },
    { id: 103, name: "Sandwich bò phô mai", price: 30000, img: "hinh/banhman/bmibotrung.jpg", sold: 600 },
    { id: 104, name: "Croissant nhân trứng", price: 45000, img: "hinh/banhman/croi.jpg", sold: 200 },
    { id: 105, name: "Bánh mì que", price: 15000, img: "hinh/banhman/bmique.jpg", sold: 800 },
    { id: 106, name: "Bánh mỳ bơ tỏi", price: 40000, img: "hinh/banhman/bmibotoi.jpg", sold: 100 },
];

// ─── NƯỚC UỐNG PHÁP ───
const dataDrinks = [
    { id: 201, name: "Trà Earl Grey nóng", price: 40000, img: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?q=80&w=600&auto=format&fit=crop", sold: 320, type: "hot" },
    { id: 202, name: "Trà Darjeeling Pháp", price: 42000, img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=600&auto=format&fit=crop", sold: 210, type: "hot" },
    { id: 203, name: "Trà hoa hồng Pháp", price: 45000, img: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?q=80&w=600&auto=format&fit=crop", sold: 180, type: "hot" },
    { id: 204, name: "Trà bạc hà nóng", price: 35000, img: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?q=80&w=600&auto=format&fit=crop", sold: 260, type: "hot" },
    { id: 205, name: "Trà đào cam sả", price: 40000, img: "https://images.unsplash.com/photo-1497534446932-c925b458314e?q=80&w=600&auto=format&fit=crop", sold: 520, type: "cold" },
    { id: 206, name: "Trà chanh đá Pháp", price: 30000, img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=600&auto=format&fit=crop", sold: 600, type: "cold" },
    { id: 207, name: "Trà đào đá", price: 38000, img: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?q=80&w=600&auto=format&fit=crop", sold: 480, type: "cold" },
    { id: 208, name: "Cà phê sữa Pháp (Café au lait)", price: 45000, img: "https://images.unsplash.com/photo-1558857563-b371033873b8?q=80&w=600&auto=format&fit=crop", sold: 550, type: "hot" },
    { id: 209, name: "Cà phê muối", price: 35000, img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop", sold: 500, type: "hot" },
    { id: 210, name: "Cà phê đá Pháp", price: 42000, img: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?q=80&w=600&auto=format&fit=crop", sold: 380, type: "cold" },
    { id: 211, name: "Cacao nóng Pháp", price: 45000, img: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?q=80&w=600&auto=format&fit=crop", sold: 400, type: "hot" },
    { id: 212, name: "Sữa nóng vani", price: 35000, img: "https://images.unsplash.com/photo-1550583724-b2692b85b150?q=80&w=600&auto=format&fit=crop", sold: 220, type: "hot" },
    { id: 213, name: "Chanh dây soda", price: 40000, img: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?q=80&w=600&auto=format&fit=crop", sold: 460, type: "cold" },
    { id: 214, name: "Matcha Latte đá", price: 50000, img: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?q=80&w=600&auto=format&fit=crop", sold: 300, type: "cold" },
    { id: 215, name: "Sinh tố dâu tây", price: 45000, img: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?q=80&w=600&auto=format&fit=crop", sold: 340, type: "cold" },
];

// ─── SET QUÀ NOEL ───
const dataGifts = [
    { id: 301, name: "Set Quà Noel Cao Cấp", price: 850000, img: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=600&auto=format&fit=crop", sold: 85, category: "cao-cap", badge: "premium" },
    { id: 302, name: "Hộp Macaron Pháp 12 viên", price: 380000, img: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?q=80&w=600&auto=format&fit=crop", sold: 320, category: "cao-cap", badge: "premium" },
    { id: 303, name: "Set Trà Chiều Pháp", price: 520000, img: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=600&auto=format&fit=crop", sold: 210, category: "cao-cap" },
    { id: 304, name: "Hộp Chocolate Pháp", price: 450000, img: "https://images.unsplash.com/photo-1511381939415-e44015466834?q=80&w=600&auto=format&fit=crop", sold: 180, category: "cao-cap", badge: "premium" },
    { id: 305, name: "Set Quà Tình Yêu Sweet", price: 650000, img: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?q=80&w=600&auto=format&fit=crop", sold: 150, category: "tinh-yeu", badge: "love" },
    { id: 306, name: "Set Bánh + Nến Lãng Mạn", price: 480000, img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=600&auto=format&fit=crop", sold: 95, category: "tinh-yeu", badge: "love" },
    { id: 307, name: "Set Quà Bạn Thân", price: 280000, img: "https://images.unsplash.com/photo-1512909006721-3d6018887383?q=80&w=600&auto=format&fit=crop", sold: 400, category: "tinh-yeu" },
    { id: 308, name: "Set Quà Gia Đình Ấm Áp", price: 720000, img: "https://images.unsplash.com/photo-1607344645866-009c320b63e0?q=80&w=600&auto=format&fit=crop", sold: 280, category: "gia-dinh" },
    { id: 309, name: "Set Croissant Sáng", price: 180000, img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=600&auto=format&fit=crop", sold: 550, category: "gia-dinh" },
    { id: 310, name: "Set Quà Em Bé", price: 250000, img: "https://images.unsplash.com/photo-1543589077-47d81606c1bf?q=80&w=600&auto=format&fit=crop", sold: 320, category: "gia-dinh" },
    { id: 311, name: "Set Quà Doanh Nghiệp VIP", price: 1500000, img: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=600&auto=format&fit=crop", sold: 45, category: "doanh-nghiep", badge: "premium" },
    { id: 312, name: "Hộp Quà Tết Tây Doanh Nghiệp", price: 950000, img: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=600&auto=format&fit=crop", sold: 60, category: "doanh-nghiep", badge: "limited" },
];

// ─── BÁNH KEM ───
const dataCream = [
    { id: 401, name: "Bánh Kem Dâu Tây Pháp", price: 250000, img: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=600&auto=format&fit=crop", sold: 150, badge: "signature" },
    { id: 402, name: "Bánh Kem Socola Truffle", price: 320000, img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=600&auto=format&fit=crop", sold: 210, badge: "signature" },
    { id: 403, name: "Bánh Kem Matcha Đậu Đỏ", price: 280000, img: "https://images.unsplash.com/photo-1515037893149-de7f840978e2?q=80&w=600&auto=format&fit=crop", sold: 180 },
    { id: 404, name: "Bánh Kem Red Velvet", price: 290000, img: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?q=80&w=600&auto=format&fit=crop", sold: 300, badge: "new" },
    { id: 405, name: "Bánh Kem Tiramisu Ý", price: 310000, img: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?q=80&w=600&auto=format&fit=crop", sold: 400 },
    { id: 406, name: "Bánh Kem Chanh Dây Mousse", price: 260000, img: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?q=80&w=600&auto=format&fit=crop", sold: 120 },
    { id: 407, name: "Bánh Kem Phô Mai Việt Quất", price: 270000, img: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=600&auto=format&fit=crop", sold: 350, badge: "new" },
    { id: 408, name: "Bánh Kem Trái Cây Nhiệt Đới", price: 240000, img: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?q=80&w=600&auto=format&fit=crop", sold: 90 },
    { id: 409, name: "Bánh Kem Dừa Hạnh Nhân", price: 230000, img: "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?q=80&w=600&auto=format&fit=crop", sold: 110 },
];

// ─── BÁNH DECOR ───
const dataDecor = [
    { id: 501, name: "Bánh Decor Unicorn 3D", price: 550000, img: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?q=80&w=600&auto=format&fit=crop", sold: 120, badge: "art" },
    { id: 502, name: "Bánh Hoa 3D Nghệ Thuật", price: 850000, img: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?q=80&w=600&auto=format&fit=crop", sold: 80, badge: "art" },
    { id: 503, name: "Bánh Minimalist Hàn Quốc", price: 350000, img: "https://images.unsplash.com/photo-1627834377411-8da5f4f09de8?q=80&w=600&auto=format&fit=crop", sold: 450, badge: "trend" },
    { id: 504, name: "Bánh Galaxy Tím Mộng Mơ", price: 650000, img: "https://images.unsplash.com/photo-1557925923-cd4648e211a0?q=80&w=600&auto=format&fit=crop", sold: 250, badge: "trend" },
    { id: 505, name: "Bánh Sinh Nhật Con Gấu", price: 400000, img: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?q=80&w=600&auto=format&fit=crop", sold: 310 },
    { id: 506, name: "Bánh Kỷ Niệm In Ảnh", price: 480000, img: "https://images.unsplash.com/photo-1579306194872-64d3b7bac4c2?q=80&w=600&auto=format&fit=crop", sold: 150 },
    { id: 507, name: "Bánh Hoàng Gia Pháp", price: 1200000, img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=600&auto=format&fit=crop", sold: 45, badge: "art" },
    { id: 508, name: "Bánh Móc Khóa Siêu Nhân", price: 420000, img: "https://images.unsplash.com/photo-1562777717-dc6984f65a63?q=80&w=600&auto=format&fit=crop", sold: 200, badge: "trend" },
    { id: 509, name: "Bánh Búp Bê Công Chúa", price: 600000, img: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?q=80&w=600&auto=format&fit=crop", sold: 95 },
];

/* ============================================================
   2. NHẬN DIỆN TRANG ĐANG MỞ
   ============================================================ */
const pageId = document.body.id;
let baseProducts = [];

if (pageId === 'page-savory') baseProducts = [...dataSavory];
else if (pageId === 'page-drinks') baseProducts = [...dataDrinks];
else if (pageId === 'page-gifts') baseProducts = [...dataGifts];
else if (pageId === 'page-cream') baseProducts = [...dataCream];
else if (pageId === 'page-decor') baseProducts = [...dataDecor];
else baseProducts = [...dataSweet]; // Mặc định

/* ============================================================
   3. BIẾN TOÀN CỤC + DOM
   ============================================================ */
const itemsPerPage = 5;
let currentPage = 1;
let currentProducts = [...baseProducts];
let wishlist = [];
let activeCategory = 'all';
let searchKeyword = '';

const productContainer     = document.getElementById('product-container');
const paginationContainer  = document.getElementById('pagination-container');
const sortSelect           = document.getElementById('sort-select');
const searchInput          = document.getElementById('search-input');
const cartSidebar          = document.getElementById('cart-sidebar');
const overlay              = document.getElementById('overlay');
const cartBtn              = document.getElementById('cart-btn');
const closeCartBtn         = document.getElementById('close-cart-btn');
const cartItemsContainer   = document.getElementById('cart-items-container');
const cartCountSpan        = document.getElementById('cart-count');
const cartHeaderCountSpan  = document.getElementById('cart-header-count');
const cartTotalPrice       = document.getElementById('cart-total-price');

const CART_STORAGE_KEY = 'heritageSucreCart';

function loadCart() {
    try {
        const savedCart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY));
        return Array.isArray(savedCart) ? savedCart : [];
    } catch (error) {
        return [];
    }
}

function saveCart() {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

let cart = loadCart();

const urlSearchParams = new URLSearchParams(window.location.search);
const initialSearch = (urlSearchParams.get('q') || '').trim();
if (initialSearch && searchInput) {
    searchInput.value = initialSearch;
    searchKeyword = initialSearch.toLowerCase();
}

/* ============================================================
   4. RENDER SẢN PHẨM
   ============================================================ */
function renderProducts() {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const productsToShow = currentProducts.slice(startIndex, endIndex);

    productContainer.innerHTML = '';

    if (productsToShow.length === 0) {
        productContainer.innerHTML = '<h3 style="grid-column: 1/-1; text-align: center; color: #7b1113; padding: 50px;">Không tìm thấy sản phẩm nào!</h3>';
        paginationContainer.innerHTML = '';
        return;
    }

    productsToShow.forEach(product => {
        const formattedPrice = new Intl.NumberFormat('vi-VN').format(product.price) + 'đ';
        const isWishlisted = wishlist.includes(product.id);
        const bestSellerBadge = product.sold >= 400 ? '<span class="badge-seller">Best Seller</span>' : '';

        // Nước uống
        let typeBadge = '';
        if (product.type === 'hot') typeBadge = '<span class="badge-type hot"><i class="fa-solid fa-mug-hot"></i> Nóng</span>';
        else if (product.type === 'cold') typeBadge = '<span class="badge-type cold"><i class="fa-solid fa-snowflake"></i> Lạnh</span>';

        // Set Quà
        let giftBadge = '';
        if (product.badge === 'premium') giftBadge = '<span class="badge-gift premium"><i class="fa-solid fa-crown"></i> Cao Cấp</span>';
        else if (product.badge === 'limited') giftBadge = '<span class="badge-gift limited"><i class="fa-solid fa-fire"></i> Giới Hạn</span>';
        else if (product.badge === 'love') giftBadge = '<span class="badge-gift love"><i class="fa-solid fa-heart"></i> Tình Yêu</span>';

        // Bánh Kem
        let creamBadge = '';
        if (product.badge === 'signature') creamBadge = '<span class="badge-cream signature"><i class="fa-solid fa-star"></i> Signature</span>';
        else if (product.badge === 'new') creamBadge = '<span class="badge-cream new"><i class="fa-solid fa-sparkles"></i> Mới</span>';

        // Bánh Decor
        let decorBadge = '';
        if (product.badge === 'art') decorBadge = '<span class="badge-decor art"><i class="fa-solid fa-wand-magic-sparkles"></i> Nghệ Thuật</span>';
        else if (product.badge === 'trend') decorBadge = '<span class="badge-decor trend"><i class="fa-solid fa-fire-flame-curved"></i> Hot Trend</span>';

        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image">
                ${bestSellerBadge} ${typeBadge} ${giftBadge} ${creamBadge} ${decorBadge}
                <img src="${product.img}" alt="${product.name}" loading="lazy" decoding="async">
                <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${product.id})">
                    <i class="${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
                </button>
            </div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-price">${formattedPrice}</div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    <i class="fa-solid fa-cart-shopping"></i> Thêm vào giỏ
                </button>
            </div>
        `;
        productContainer.appendChild(card);
    });

    renderPagination();
}

/* ============================================================
   5. PHÂN TRANG
   ============================================================ */
function renderPagination() {
    const totalPages = Math.ceil(currentProducts.length / itemsPerPage);
    paginationContainer.innerHTML = '';
    if (totalPages <= 1) return;

    for (let i = 1; i <= totalPages; i++) {
        const btn = document.createElement('button');
        btn.className = `page-num ${i === currentPage ? 'active' : ''}`;
        btn.innerText = i;
        btn.onclick = () => { currentPage = i; renderProducts(); window.scrollTo({ top: 400, behavior: 'smooth' }); };
        paginationContainer.appendChild(btn);
    }

    const nextBtn = document.createElement('button');
    nextBtn.className = 'page-next';
    nextBtn.innerHTML = '<i class="fa-solid fa-chevron-right"></i>';
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.onclick = () => { if (currentPage < totalPages) { currentPage++; renderProducts(); window.scrollTo({ top: 400, behavior: 'smooth' }); } };
    paginationContainer.appendChild(nextBtn);
}

/* ============================================================
   6. BỘ LỌC & SẮP XẾP
   ============================================================ */
function applyFilters() {
    currentProducts = baseProducts.filter(p => {
        const matchSearch = p.name.toLowerCase().includes(searchKeyword);
        const matchCat = activeCategory === 'all' || p.category === activeCategory;
        return matchSearch && matchCat;
    });
}

sortSelect.addEventListener('change', (e) => {
    const sortValue = e.target.value;
    applyFilters();
    if (sortValue === 'price-asc') currentProducts.sort((a, b) => a.price - b.price);
    else if (sortValue === 'price-desc') currentProducts.sort((a, b) => b.price - a.price);
    else if (sortValue === 'bestseller') currentProducts.sort((a, b) => b.sold - a.sold);
    currentPage = 1;
    renderProducts();
});

searchInput.addEventListener('input', (e) => {
    searchKeyword = e.target.value.toLowerCase().trim();
    applyFilters();
    currentPage = 1;
    renderProducts();
});

document.querySelectorAll('.gift-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.gift-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeCategory = btn.dataset.filter;
        applyFilters();
        currentPage = 1;
        renderProducts();
    });
});

/* ============================================================
   7. YÊU THÍCH & GIỎ HÀNG
   ============================================================ */
function toggleWishlist(productId) {
    const index = wishlist.indexOf(productId);
    if (index > -1) wishlist.splice(index, 1);
    else wishlist.push(productId);
    renderProducts();
}

function toggleCart() {
    cartSidebar.classList.toggle('active');
    overlay.classList.toggle('active');
}
cartBtn.addEventListener('click', toggleCart);
closeCartBtn.addEventListener('click', toggleCart);
overlay.addEventListener('click', toggleCart);

const checkoutBtn = document.querySelector('.btn-checkout');
if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) return;
        window.location.href = 'thanhtoan/thanhtoan.html';
    });
}

function addToCart(productId) {
    const product = baseProducts.find(p => p.id === productId);
    if (!product) return;
    const cartItem = cart.find(item => item.id === productId);
    if (cartItem) cartItem.quantity += 1;
    else cart.push({ ...product, quantity: 1 });
    saveCart();
    updateCartUI();
    if (!cartSidebar.classList.contains('active')) toggleCart();
}

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountSpan.innerText = totalItems;
    cartHeaderCountSpan.innerText = totalItems;
    cartItemsContainer.innerHTML = '';
    let totalPrice = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align:center; color:#888; margin-top:20px;">Giỏ hàng trống!</p>';
    } else {
        cart.forEach(item => {
            const formattedPrice = new Intl.NumberFormat('vi-VN').format(item.price) + 'đ';
            totalPrice += item.price * item.quantity;
            cartItemsContainer.innerHTML += `
                <div class="cart-item">
                    <img src="${item.img}" alt="${item.name}" loading="lazy" decoding="async">
                    <div class="cart-item-info">
                        <div class="cart-item-title">${item.name}</div>
                        <div class="cart-item-price">${formattedPrice}</div>
                        <div class="cart-item-actions">
                            <div class="qty-controls">
                                <button onclick="changeQuantity(${item.id}, -1)">-</button>
                                <span>${item.quantity}</span>
                                <button onclick="changeQuantity(${item.id}, 1)">+</button>
                            </div>
                            <button class="delete-btn" onclick="removeFromCart(${item.id})"><i class="fa-regular fa-trash-can"></i></button>
                        </div>
                    </div>
                </div>
            `;
        });
    }
    cartTotalPrice.innerText = new Intl.NumberFormat('vi-VN').format(totalPrice) + 'đ';
}

function changeQuantity(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) removeFromCart(productId);
        else {
            saveCart();
            updateCartUI();
        }
    }
}

function removeFromCart(productId) {
    cart = cart.filter(i => i.id !== productId);
    saveCart();
    updateCartUI();
}

window.addEventListener('storage', (event) => {
    if (event.key === CART_STORAGE_KEY) {
        cart = loadCart();
        updateCartUI();
    }
});

/* ============================================================
   8. KHỞI CHẠY
   ============================================================ */
applyFilters();
renderProducts();
updateCartUI();