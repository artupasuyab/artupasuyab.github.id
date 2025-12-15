/* Product Data */
const products = [

    {
        id: "511",
        category: "A",
        name: "511 – Starter Bangkok (Crumble)",
        image: "images/pur 511.jpg", // We will generate this later
        variants: [
            { unit: "Kg", priceDisplay: "Rp 14.000 – 16.000", price: 15000 },
            { unit: "Sak (50kg)", priceDisplay: "Rp 700.000 – 800.000", price: 750000 }
        ]
    },
    {
        id: "591",
        category: "A",
        name: "591 – Grower Bangkok",
        image: "images/pur 591.jpg",
        variants: [
            { unit: "Kg", priceDisplay: "Rp 13.500 – 15.000", price: 14250 },
            { unit: "Sak", priceDisplay: "Rp 675.000 – 750.000", price: 712500 }
        ]
    },
    {
        id: "592",
        category: "A",
        name: "592 – Finisher Bangkok",
        image: "images/pur 592.jpeg",
        variants: [
            { unit: "Kg", priceDisplay: "Rp 13.000 – 14.500", price: 13750 },
            { unit: "Sak", priceDisplay: "Rp 650.000 – 725.000", price: 687500 }
        ]
    },
    {
        id: "594",
        category: "A",
        name: "594 – Finisher Plus Bangkok",
        image: "images/pur 594.jpg",
        variants: [
            { unit: "Kg", priceDisplay: "Rp 13.500 – 15.000", price: 14250 },
            { unit: "Sak", priceDisplay: "Rp 675.000 – 750.000", price: 712500 }
        ]
    },
    {
        id: "jagung",
        category: "B",
        name: "Jagung Pecah",
        image: "images/Jagung Pecah.jpg",
        variants: [
            { unit: "Kg", priceDisplay: "Rp 7.000 – 9.000", price: 8000 },
            { unit: "Sak", priceDisplay: "Rp 350.000 – 450.000", price: 400000 }
        ]
    },
    {
        id: "dedak",
        category: "B",
        name: "Dedak Halus",
        image: "images/Dedak Halus.png",
        variants: [
            { unit: "Kg", priceDisplay: "Rp 4.000 – 6.000", price: 5000 },
            { unit: "Sak", priceDisplay: "Rp 200.000 – 300.000", price: 250000 }
        ]
    },
    {
        id: "minyak_ikan",
        category: "B",
        name: "Minyak Ikan",
        image: "images/minyak_ikan.jpg",
        variants: [
            { unit: "Kg", priceDisplay: "Rp 12.000 – 18.000", price: 15000 },
            { unit: "Sak", priceDisplay: "Rp 600.000 – 900.000", price: 750000 }
        ]
    },
    {
        id: "vit_otot",
        category: "B",
        name: "Vitamin Otot & Nafsu Makan",
        image: "images/Vitamin Otot & Nafsu Makan.jpeg",
        variants: [
            { unit: "Pcs", priceDisplay: "Rp 20.000 – 45.000", price: 32500 }
        ]
    },
    {
        id: "jamu",
        category: "B",
        name: "Jamu Ayam Bangkok",
        image: "images/Jamu Ayam Bangkok.jpg",
        variants: [
            { unit: "Pcs", priceDisplay: "Rp 25.000 – 60.000", price: 42500 }
        ]
    },
    {
        id: "tempat_pakan",
        category: "B",
        name: "Tempat Pakan Ayam",
        image: "images/Tempat Pakan Ayam.webp",
        variants: [
            { unit: "Pcs", priceDisplay: "Hubungi Penjual", price: 0 }
        ]
    },
    {
        id: "tempat_minum",
        category: "B",
        name: "Tempat Minum Ayam",
        image: "images/Tempat Minum Ayam.jpg",
        variants: [
            { unit: "Pcs", priceDisplay: "Hubungi Penjual", price: 0 }
        ]
    },
    {
        id: "sekam",
        category: "B",
        name: "Sekam Alas Kandang",
        image: "images/Sekam Alas Kandang.jpg",
        variants: [
            { unit: "Sak", priceDisplay: "Hubungi Penjual", price: 0 }
        ]
    },
    {
        id: "disinfektan",
        category: "B",
        name: "Disinfektan Kandang",
        image: "images/Disinfektan Kandang.jpg",
        variants: [
            { unit: "Pcs", priceDisplay: "Hubungi Penjual", price: 0 }
        ]
    }
];

// STATE management
let cart = [];

// DOM Elements
const productsGrid = document.getElementById('products-grid');
const cartModal = document.getElementById('cart-modal');
const cartItemsContainer = document.getElementById('cart-items');
const cartCountElement = document.getElementById('cart-count');
const cartTotalElement = document.getElementById('cart-total');

// Init
document.addEventListener('DOMContentLoaded', () => {
    filterProducts('all');
});

// Render Products
function filterProducts(category) {
    // Update Active Tab
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event ? event.target.classList.add('active') : document.querySelector('.tab-btn').classList.add('active');

    // Filter Logic
    const filtered = category === 'all'
        ? products
        : products.filter(p => p.category === category);

    // Render grid
    productsGrid.innerHTML = filtered.map(product => {
        // Create variant select options
        const variantOptions = product.variants.map((v, index) =>
            `<option value="${index}">${v.unit} - ${v.priceDisplay}</option>`
        ).join('');

        // Fallback image logic if specific one isn't perfect, but we try to rely on provided paths
        // We ensure the image path is valid in the data below.

        return `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" onerror="this.src='images/pur 511.jpg'" style="width:100%; height:100%; object-fit:cover;">
            </div>
            <div class="product-info">
                <span class="product-category">Kategori ${product.category}</span>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">
                    <select id="variant-${product.id}" class="variant-select" style="width:100%; padding:8px; margin-bottom:10px; border:1px solid #ddd; border-radius:4px;">
                        ${variantOptions}
                    </select>
                </div>
                <button onclick="addToCart('${product.id}')" class="add-btn">
                    <i class="fa-solid fa-cart-plus"></i> Tambah
                </button>
            </div>
        </div>
        `;
    }).join('');
}

// Cart Logic
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const variantIndex = document.getElementById(`variant-${productId}`).value;
    const variant = product.variants[variantIndex];

    // Check if distinct item exists (same product AND same variant)
    const existingItem = cart.find(item => item.id === productId && item.variant.unit === variant.unit);

    if (existingItem) {
        existingItem.qty++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            variant: variant,
            qty: 1
        });
    }

    updateCartUI();
    toggleCart(); // Optional: open cart when added
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function updateQty(index, change) {
    if (cart[index].qty + change > 0) {
        cart[index].qty += change;
        updateCartUI();
    }
}

function updateCartUI() {
    cartCountElement.innerText = cart.reduce((acc, item) => acc + item.qty, 0);

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart-msg">Keranjang masih kosong.</p>';
        cartTotalElement.innerText = "Rp 0";
        return;
    }

    let totalEstimate = 0;

    cartItemsContainer.innerHTML = cart.map((item, index) => {
        const itemTotal = item.variant.price * item.qty;
        totalEstimate += itemTotal;

        return `
        <div class="cart-item">
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <div class="cart-item-variant">${item.variant.unit} | ${item.variant.priceDisplay}</div>
                <div class="cart-controls">
                    <button class="qty-btn" onclick="updateQty(${index}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="updateQty(${index}, 1)">+</button>
                </div>
            </div>
            <div style="text-align:right">
                <button onclick="removeFromCart(${index})" style="background:none; border:none; color:red; cursor:pointer;">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        </div>
        `;
    }).join('');

    // Format Rupiah
    const formatter = new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    });

    cartTotalElement.innerText = formatter.format(totalEstimate) + " (Est.)";
}

function toggleCart() {
    cartModal.classList.toggle('open');
}

// Checkout WhatsApp
function checkout() {
    if (cart.length === 0) return;

    const phoneNumber = "6285729956853"; // 085729956853 -> 62857...
    let message = "Halo Berkah Poultry, saya ingin memesan produk berikut:%0a%0a";

    cart.forEach((item, index) => {
        message += `${index + 1}. ${item.name} (${item.variant.unit}) - ${item.qty} pcs%0a`;
    });

    // Add footer to message
    const totalText = cartTotalElement.innerText;
    message += `%0aTotal Estimasi: ${totalText} %0a%0aMohon info ketersediaan dan total harga final. Terima kasih.`;

    const url = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(url, '_blank');
}
