function toggleMobileMenu() {
    const sidebar = document.getElementById("mobileSidebar");
    sidebar.classList.toggle("active");
}

// Navbar background change on scroll
window.onscroll = function() {
    let nav = document.querySelector(".navbar");
    if (window.scrollY > 50) {
        nav.style.padding = "12px 8%";
        nav.style.background = "#0d0d0d";
    } else {
        nav.style.padding = "20px 8%";
        nav.style.background = "rgba(13, 13, 13, 0.8)";
    }
};
let cart = [];

function toggleCart() {
    document.getElementById('cartOverlay').classList.toggle('active');
}

// Button Click Event
document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.onclick = function() {
        const card = this.closest('.food-card');
        const name = card.querySelector('h3').innerText;
        const price = parseInt(card.querySelector('.price').innerText.replace('₹', ''));
        
        addItem(name, price);
        if(!document.getElementById('cartOverlay').classList.contains('active')) toggleCart();
    }
});

function addItem(name, price) {
    const existingItem = cart.find(i => i.name === name);
    if (existingItem) {
        existingItem.qty++;
    } else {
        cart.push({ name, price, qty: 1 });
    }
    renderCart();
}

function updateQty(name, delta) {
    const item = cart.find(i => i.name === name);
    if (item) {
        item.qty += delta;
        if (item.qty < 1) removeItem(name);
    }
    renderCart();
}

function removeItem(name) {
    cart = cart.filter(i => i.name !== name);
    renderCart();
}

function renderCart() {
    const container = document.getElementById('cartItems');
    const badge = document.querySelector('.cart-badge');
    const totalEl = document.getElementById('cartTotal');
    const grandTotalEl = document.getElementById('grandTotal');

    // Update Badge
    badge.innerText = cart.reduce((acc, item) => acc + item.qty, 0);

    if (cart.length === 0) {
        container.innerHTML = `<div class="empty-state" style="text-align:center; padding:50px 0; color:#444;">
            <i class="fas fa-shopping-cart" style="font-size:3rem; margin-bottom:15px;"></i>
            <p>Your cart is empty</p>
        </div>`;
    } else {
        container.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="item-info">
                    <h4>${item.name}</h4>
                    <p>₹${item.price * item.qty}</p>
                </div>
                <div class="item-controls">
                    <button onclick="updateQty('${item.name}', -1)">-</button>
                    <span>${item.qty}</span>
                    <button onclick="updateQty('${item.name}', 1)">+</button>
                </div>
                <i class="fas fa-trash-alt delete-item" onclick="removeItem('${item.name}')"></i>
            </div>
        `).join('');
    }

    const total = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
    totalEl.innerText = `₹${total}`;
    grandTotalEl.innerText = `₹${total}`;
}
// Sidebar ke Checkout button ka code
document.querySelector('.checkout-btn').onclick = function() {
    // Yahan check karo ki 'cart' array khali toh nahi hai
    if (cart.length === 0) {
        alert("Bhai, cart khali hai! Pehle kuch add toh karo.");
        return;
    }

    // CRITICAL STEP: Cart ko LocalStorage mein save karna
    localStorage.setItem('shreeDosaramCart', JSON.stringify(cart));

    // Ab naye page par bhejo
    window.location.href = 'checkout.html';
};