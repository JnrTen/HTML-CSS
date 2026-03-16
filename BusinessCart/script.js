/**
 * script.js - JnrTen Tech Shop with WhatsApp Checkout
 * Complete working cart, wishlist, and WhatsApp order integration
 */

// ==================== CONFIGURATION ====================
const WHATSAPP_NUMBER = '+263780809483'; // Your WhatsApp business number
const BUSINESS_NAME = 'JnrTen Tech Shop';

// ==================== GLOBAL DATA ====================
let cart = [];
let wishlist = [];

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', function() {
    console.log("JnrTen Tech Shop - Initializing...");
    
    // Set flash sale timer
    const timerEl = document.getElementById('saleTimer');
    if (timerEl) timerEl.innerText = '22:51:55';

    // Load from localStorage
    loadCart();
    loadWishlist();

    // Update UI counts
    updateCartCount();
    updateWishlistCount();

    // Attach event listeners to all product cards
    attachProductCardEvents();

    // Attach other event listeners
    attachFilterEvents();
    attachHeaderEvents();
    attachScrollProgress();
    attachQuickViewEvents();
    attachContactForm();

    // Render cart drawer
    renderCartDrawer();
    
    console.log("Initialization complete!");
});

// ==================== CART FUNCTIONS ====================
function loadCart() {
    const saved = localStorage.getItem('jnrtenCart');
    if (saved) {
        try {
            cart = JSON.parse(saved);
        } catch (e) {
            cart = [];
        }
    } else {
        cart = [];
    }
}

function saveCart() {
    localStorage.setItem('jnrtenCart', JSON.stringify(cart));
    updateCartCount();
    renderCartDrawer();
}

function updateCartCount() {
    const countEl = document.querySelector('.cart-icon .count-badge');
    if (countEl) {
        const total = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
        countEl.textContent = total;
    }
}

function addToCart(product) {
    const existing = cart.find(item => item.id === product.id);
    
    if (existing) {
        existing.quantity = (existing.quantity || 1) + 1;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    saveCart();
    showNotification(`${product.title} added to cart ✓`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    showNotification('Item removed from cart');
}

function updateCartItemQuantity(productId, newQuantity) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = newQuantity;
            saveCart();
        }
    }
}

function clearCart() {
    cart = [];
    saveCart();
    showNotification('Cart cleared');
}

function renderCartDrawer() {
    const itemsContainer = document.getElementById('cartItems');
    const subtotalEl = document.getElementById('cartSubtotal');
    if (!itemsContainer || !subtotalEl) return;

    if (!cart || cart.length === 0) {
        itemsContainer.innerHTML = '<p style="text-align:center;color:#64748b; padding:20px;">Your cart is empty</p>';
        subtotalEl.textContent = '$0.00';
        return;
    }

    let html = '';
    let subtotal = 0;
    
    cart.forEach(item => {
        const price = parseFloat(item.price) || 0;
        const qty = item.quantity || 1;
        subtotal += price * qty;
        
        const imageUrl = item.image || 'https://via.placeholder.com/60';
        
        html += `
            <div class="cart-item" style="display:flex; gap:10px; margin-bottom:15px; padding-bottom:10px; border-bottom:1px solid #eee;">
                <img src="${imageUrl}" alt="${item.title}" style="width:60px; height:60px; border-radius:12px; object-fit:cover;">
                <div style="flex:1;">
                    <div style="font-weight:600;">${item.title}</div>
                    <div style="color:#2563eb;">$${price.toFixed(2)}</div>
                    <div style="display:flex; align-items:center; gap:8px; margin-top:4px;">
                        <button class="qty-btn" style="padding:2px 8px; border:1px solid #ddd; background:white; border-radius:20px; cursor:pointer;" onclick="updateCartItemQuantity('${item.id}', ${qty-1})">−</button>
                        <span>${qty}</span>
                        <button class="qty-btn" style="padding:2px 8px; border:1px solid #ddd; background:white; border-radius:20px; cursor:pointer;" onclick="updateCartItemQuantity('${item.id}', ${qty+1})">+</button>
                    </div>
                </div>
                <button style="background:none; border:none; color:#ef4444; cursor:pointer;" onclick="removeFromCart('${item.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    });
    
    itemsContainer.innerHTML = html;
    subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
}

// ==================== WHATSAPP CHECKOUT FUNCTION ====================
function sendOrderToWhatsApp() {
    if (!cart || cart.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }

    // Calculate totals
    let subtotal = 0;
    let orderDetails = [];
    
    cart.forEach(item => {
        const price = parseFloat(item.price) || 0;
        const qty = item.quantity || 1;
        const itemTotal = price * qty;
        subtotal += itemTotal;
        
        orderDetails.push({
            name: item.title,
            price: price,
            quantity: qty,
            total: itemTotal
        });
    });

    // Format the order message
    const date = new Date();
    const orderDate = date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
    
    let message = `🛍️ *NEW ORDER - ${BUSINESS_NAME}*\n`;
    message += `📅 ${orderDate}\n`;
    message += `━━━━━━━━━━━━━━━━\n\n`;
    
    message += `*ORDER DETAILS:*\n`;
    orderDetails.forEach((item, index) => {
        message += `${index + 1}. *${item.name}*\n`;
        message += `   Qty: ${item.quantity} × $${item.price.toFixed(2)} = $${item.total.toFixed(2)}\n`;
    });
    
    message += `\n━━━━━━━━━━━━━━━━\n`;
    message += `*SUBTOTAL: $${subtotal.toFixed(2)}*\n`;
    
    // Add shipping info
    const shipping = subtotal >= 100 ? 0 : 10;
    const total = subtotal + shipping;
    
    message += `*Shipping:* ${shipping === 0 ? 'FREE' : '$' + shipping.toFixed(2)}\n`;
    message += `*TOTAL: $${total.toFixed(2)}*\n`;
    message += `━━━━━━━━━━━━━━━━\n\n`;
    
    message += `📦 *Delivery Information*\n`;
    message += `Please provide your:\n`;
    message += `• Full Name\n`;
    message += `• Delivery Address\n`;
    message += `• Phone Number\n\n`;
    
    message += `💳 *Payment Method*\n`;
    message += `Select payment option:\n`;
    message += `• Cash on Delivery\n`;
    message += `• Mobile Money\n`;
    message += `• Bank Transfer\n\n`;
    
    message += `_Thank you for shopping with ${BUSINESS_NAME}!_`;
    
    // Encode the message for URL
    const encodedMessage = encodeURIComponent(message);
    
    // Create WhatsApp URL
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, '')}?text=${encodedMessage}`;
    
    // Open WhatsApp in new tab
    window.open(whatsappUrl, '_blank');
    
    // Optional: Clear cart after sending to WhatsApp
    // Uncomment the next line if you want to clear cart after order
    // clearCart();
    
    showNotification('Opening WhatsApp to complete order...');
}

// ==================== WISHLIST FUNCTIONS ====================
function loadWishlist() {
    const saved = localStorage.getItem('jnrtenWishlist');
    if (saved) {
        try {
            wishlist = JSON.parse(saved);
        } catch (e) {
            wishlist = [];
        }
    } else {
        wishlist = [];
    }
    updateWishlistUI();
}

function saveWishlist() {
    localStorage.setItem('jnrtenWishlist', JSON.stringify(wishlist));
    updateWishlistCount();
    updateWishlistUI();
}

function updateWishlistCount() {
    const countEl = document.querySelector('.wishlist-icon .count-badge');
    if (countEl) countEl.textContent = wishlist.length;
}

function toggleWishlist(product) {
    const exists = wishlist.some(item => item.id === product.id);
    
    if (exists) {
        wishlist = wishlist.filter(item => item.id !== product.id);
        showNotification(`${product.title} removed from wishlist`);
    } else {
        wishlist.push({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image
        });
        showNotification(`${product.title} added to wishlist ♥`);
    }
    saveWishlist();
}

function updateWishlistUI() {
    document.querySelectorAll('.wish-btn').forEach(btn => {
        const card = btn.closest('.product-card');
        if (!card) return;
        
        const product = getProductDataFromCard(card);
        const exists = wishlist.some(item => item.id === product.id);
        
        const icon = btn.querySelector('i');
        if (exists) {
            btn.classList.add('active');
            if (icon) {
                icon.classList.remove('far');
                icon.classList.add('fas');
                icon.style.color = '#ef4444';
            }
        } else {
            btn.classList.remove('active');
            if (icon) {
                icon.classList.remove('fas');
                icon.classList.add('far');
                icon.style.color = '';
            }
        }
    });
}

// ==================== PRODUCT CARD HELPERS ====================
function getProductDataFromCard(card) {
    const img = card.querySelector('img');
    const imageUrl = img ? img.src : 'https://via.placeholder.com/200';
    
    const titleEl = card.querySelector('h3');
    const title = titleEl ? titleEl.textContent.trim() : 'Product';
    
    const priceEl = card.querySelector('.price');
    let priceText = priceEl ? priceEl.textContent.trim() : '0';
    priceText = priceText.replace(/[^0-9.]/g, '');
    const price = parseFloat(priceText) || 0;
    
    // Create or use existing ID
    let id = card.dataset.id;
    if (!id) {
        id = title.replace(/\s+/g, '-').toLowerCase() + '_' + price;
        card.dataset.id = id;
    }
    
    return { id, title, price, image: imageUrl };
}

function attachProductCardEvents() {
    document.querySelectorAll('.product-card').forEach(card => {
        // Add to cart button
        const cartBtn = card.querySelector('.btn-secondary');
        if (cartBtn) {
            cartBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const product = getProductDataFromCard(card);
                addToCart(product);
            });
        }

        // Wishlist button
        const wishBtn = card.querySelector('.wish-btn');
        if (wishBtn) {
            wishBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const product = getProductDataFromCard(card);
                toggleWishlist(product);
            });
        }

        // Quick view on image click
        const img = card.querySelector('img');
        if (img) {
            img.addEventListener('click', (e) => {
                e.stopPropagation();
                const product = getProductDataFromCard(card);
                openQuickView(product);
            });
        }
    });
}

// ==================== FILTER & SEARCH ====================
function attachFilterEvents() {
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const sortSelect = document.getElementById('sortPrice');

    if (searchInput) searchInput.addEventListener('input', filterProducts);
    if (categoryFilter) categoryFilter.addEventListener('change', filterProducts);
    if (sortSelect) sortSelect.addEventListener('change', filterProducts);
}

function filterProducts() {
    const searchTerm = document.getElementById('searchInput')?.value.toLowerCase() || '';
    const category = document.getElementById('categoryFilter')?.value || 'all';
    const sort = document.getElementById('sortPrice')?.value || 'default';

    const allProducts = document.querySelectorAll('.product-card');
    
    allProducts.forEach(card => {
        const title = card.querySelector('h3')?.textContent?.toLowerCase() || '';
        const desc = card.querySelector('p')?.textContent?.toLowerCase() || '';
        const matchesSearch = title.includes(searchTerm) || desc.includes(searchTerm);

        const cardCategory = card.dataset.category || 'other';
        const matchesCategory = category === 'all' || cardCategory === category;

        card.style.display = (matchesSearch && matchesCategory) ? 'block' : 'none';
    });

    // Update wishlist UI after filtering
    updateWishlistUI();
}

// ==================== QUICK VIEW MODAL ====================
function openQuickView(product) {
    const modal = document.getElementById('quickViewModal');
    const overlay = document.getElementById('overlay');
    if (!modal || !overlay) return;

    document.getElementById('qvImage').src = product.image;
    document.getElementById('qvTitle').textContent = product.title;
    document.getElementById('qvMeta').innerHTML = `Price: $${product.price.toFixed(2)}`;

    // Set up add to cart from quick view
    const qvAddBtn = document.getElementById('qvAddToCart');
    if (!qvAddBtn) {
        // Create add to cart button if it doesn't exist
        const meta = document.getElementById('qvMeta');
        const btn = document.createElement('button');
        btn.id = 'qvAddToCart';
        btn.className = 'btn btn-primary';
        btn.textContent = 'Add to Cart';
        btn.style.marginTop = '15px';
        btn.style.width = '100%';
        meta.parentNode.appendChild(btn);
    }
    
    document.getElementById('qvAddToCart').onclick = () => {
        addToCart(product);
        closeQuickView();
    };

    modal.classList.add('active');
    overlay.classList.add('active');
    modal.style.display = 'flex';
    overlay.style.display = 'block';
}

function closeQuickView() {
    const modal = document.getElementById('quickViewModal');
    const overlay = document.getElementById('overlay');
    if (modal) {
        modal.classList.remove('active');
        modal.style.display = 'none';
    }
    if (overlay) {
        overlay.classList.remove('active');
        overlay.style.display = 'none';
    }
}

function attachQuickViewEvents() {
    const closeBtn = document.getElementById('qvClose');
    const overlay = document.getElementById('overlay');
    
    if (closeBtn) closeBtn.addEventListener('click', closeQuickView);
    if (overlay) overlay.addEventListener('click', closeQuickView);
}

// ==================== CART DRAWER WITH WHATSAPP BUTTON ====================
function openCartDrawer() {
    const drawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('overlay');
    if (drawer) {
        drawer.classList.add('open');
        drawer.style.right = '0';
        renderCartDrawer();
        
        // Add WhatsApp button to drawer if not exists
        addWhatsAppButtonToDrawer();
    }
    if (overlay) {
        overlay.classList.add('active');
        overlay.style.display = 'block';
    }
}

function closeCartDrawer() {
    const drawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('overlay');
    if (drawer) {
        drawer.classList.remove('open');
        drawer.style.right = '-400px';
    }
    if (overlay) {
        overlay.classList.remove('active');
        overlay.style.display = 'none';
    }
}

function addWhatsAppButtonToDrawer() {
    const drawerFoot = document.querySelector('.drawer-foot');
    if (!drawerFoot) return;
    
    // Check if WhatsApp button already exists
    if (document.getElementById('whatsappOrderBtn')) return;
    
    // Create WhatsApp order button
    const whatsappBtn = document.createElement('button');
    whatsappBtn.id = 'whatsappOrderBtn';
    whatsappBtn.className = 'btn btn-success';
    whatsappBtn.innerHTML = '<i class="fab fa-whatsapp"></i> Order via WhatsApp';
    whatsappBtn.style.backgroundColor = '#25D366';
    whatsappBtn.style.color = 'white';
    whatsappBtn.style.border = 'none';
    whatsappBtn.style.padding = '12px 18px';
    whatsappBtn.style.borderRadius = '40px';
    whatsappBtn.style.fontWeight = '600';
    whatsappBtn.style.cursor = 'pointer';
    whatsappBtn.style.marginTop = '10px';
    whatsappBtn.style.width = '100%';
    whatsappBtn.style.display = 'flex';
    whatsappBtn.style.alignItems = 'center';
    whatsappBtn.style.justifyContent = 'center';
    whatsappBtn.style.gap = '8px';
    
    whatsappBtn.onclick = function() {
        sendOrderToWhatsApp();
    };
    
    drawerFoot.appendChild(whatsappBtn);
}

function attachHeaderEvents() {
    const cartIcon = document.querySelector('.cart-icon');
    const drawerClose = document.getElementById('drawerClose');
    const overlay = document.getElementById('overlay');
    const wishlistIcon = document.querySelector('.wishlist-icon');

    if (cartIcon) {
        cartIcon.addEventListener('click', (e) => {
            e.preventDefault();
            openCartDrawer();
        });
    }
    
    if (drawerClose) {
        drawerClose.addEventListener('click', closeCartDrawer);
    }
    
    if (overlay) {
        overlay.addEventListener('click', closeCartDrawer);
    }

    if (wishlistIcon) {
        wishlistIcon.addEventListener('click', (e) => {
            e.preventDefault();
            showNotification(`You have ${wishlist.length} items in wishlist`);
        });
    }
}

// ==================== SCROLL PROGRESS ====================
function attachScrollProgress() {
    const progressBar = document.getElementById('scrollProgress');
    if (!progressBar) return;
    
    window.addEventListener('scroll', () => {
        const winScroll = document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// ==================== CONTACT FORM ====================
function attachContactForm() {
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form data
            const name = form.querySelector('input[type="text"]')?.value || 'Customer';
            const email = form.querySelector('input[type="email"]')?.value || 'Not provided';
            const message = form.querySelector('textarea')?.value || 'No message';
            
            // Create WhatsApp message for contact
            const contactMessage = `📬 *New Contact Message*\n\n*Name:* ${name}\n*Email:* ${email}\n*Message:* ${message}`;
            const encodedMsg = encodeURIComponent(contactMessage);
            const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, '')}?text=${encodedMsg}`;
            
            // Open WhatsApp
            window.open(whatsappUrl, '_blank');
            
            showNotification('Opening WhatsApp to send message...');
            form.reset();
        });
    }
}

// ==================== NOTIFICATION TOAST ====================
function showNotification(message) {
    // Remove existing toast
    const existingToast = document.getElementById('shopToast');
    if (existingToast) existingToast.remove();
    
    const toast = document.createElement('div');
    toast.id = 'shopToast';
    toast.textContent = message;
    toast.style.position = 'fixed';
    toast.style.bottom = '20px';
    toast.style.left = '50%';
    toast.style.transform = 'translateX(-50%)';
    toast.style.backgroundColor = '#2563eb';
    toast.style.color = 'white';
    toast.style.padding = '12px 24px';
    toast.style.borderRadius = '40px';
    toast.style.boxShadow = '0 10px 25px rgba(0,0,0,0.2)';
    toast.style.zIndex = '9999';
    toast.style.fontWeight = '500';
    document.body.appendChild(toast);

    setTimeout(() => {
        if (toast.parentNode) toast.remove();
    }, 2500);
}

// ==================== MAKE SURE MODALS ARE HIDDEN INITIALLY ====================
document.addEventListener('DOMContentLoaded', function() {
    // Hide modals initially
    const modal = document.getElementById('quickViewModal');
    const overlay = document.getElementById('overlay');
    const drawer = document.getElementById('cartDrawer');
    
    if (modal) modal.style.display = 'none';
    if (overlay) overlay.style.display = 'none';
    if (drawer) drawer.style.right = '-400px';
});

// ==================== EXPOSE GLOBALLY ====================
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateCartItemQuantity = updateCartItemQuantity;
window.toggleWishlist = toggleWishlist;
window.openQuickView = openQuickView;
window.closeQuickView = closeQuickView;
window.openCartDrawer = openCartDrawer;
window.closeCartDrawer = closeCartDrawer;
window.sendOrderToWhatsApp = sendOrderToWhatsApp;
window.showNotification = showNotification;
window.clearCart = clearCart;