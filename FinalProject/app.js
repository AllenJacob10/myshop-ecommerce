document.addEventListener('DOMContentLoaded', () => {
    const products = [
        {
            id: 1,
            title: 'Wireless Headphones',
            price: 59.99,
            image: 'images/headphones.jpg',
            description: 'High quality wireless headphones with noise cancellation.'
        },
        {
            id: 2,
            title: 'Smart Watch',
            price: 99.99,
            image: 'images/smartwatch.jpg',
            description: 'Wearable smart watch with health tracking features.'
        },
        {
            id: 3,
            title: 'Gaming Console',
            price: 299.99,
            image: 'images/console.jpg',
            description: 'Next-gen gaming console for immersive experiences.'
        }
    ];

    // Cart data
    let cartItems = [];

    const productsContainer = document.getElementById('products');
    const cartBtn = document.getElementById('cartBtn');
    const cartCount = document.getElementById('cartCount');
    const cartModal = document.getElementById('cartModal');
    const cartItemsList = document.getElementById('cartItems');
    const closeModal = document.querySelector('.close');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const searchInput = document.getElementById('search');

    // Render Products
    function renderProducts(filter = '') {
        productsContainer.innerHTML = '';
        const filteredProducts = products.filter(product =>
            product.title.toLowerCase().includes(filter.toLowerCase())
        );
        filteredProducts.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <img src="${product.image}" alt="${product.title}" loading="lazy" />
                <div class="product-info">
                    <h2 class="product-title">${product.title}</h2>
                    <p>${product.description}</p>
                    <p class="product-price">$${product.price.toFixed(2)}</p>
                    <button class="buy-btn" data-id="${product.id}">Add to Cart</button>
                </div>
            `;
            productsContainer.appendChild(card);
        });
    }

    // Render Cart
    function renderCart() {
        cartItemsList.innerHTML = '';
        cartItems.forEach(item => {
            const li = document.createElement('li');
            li.textContent = `${item.title} - $${item.price.toFixed(2)} x ${item.quantity}`;
            const removeBtn = document.createElement('button');
            removeBtn.textContent = 'Remove';
            removeBtn.style.marginLeft = '10px';
            removeBtn.onclick = () => removeFromCart(item.id);
            li.appendChild(removeBtn);
            cartItemsList.appendChild(li);
        });
        cartCount.textContent = cartItems.reduce((sum, item) => sum + item.quantity, 0);
        if (cartItems.length === 0) {
            const emptyText = document.createElement('p');
            emptyText.textContent = 'Your cart is empty.';
            cartItemsList.appendChild(emptyText);
        }
    }

    // Add to Cart
    function addToCart(productId) {
        const product = products.find(p => p.id === productId);
        if (!product) return;
        const found = cartItems.find(item => item.id === productId);
        if (found) {
            found.quantity++;
        } else {
            cartItems.push({ ...product, quantity: 1 });
        }
        renderCart();
        animateCartBtn();
    }

    // Remove from Cart
    function removeFromCart(productId) {
        cartItems = cartItems.filter(item => item.id !== productId);
        renderCart();
    }

    // Open Cart Modal
    cartBtn.addEventListener('click', () => {
        cartModal.style.display = 'block';
    });

    // Close Modal
    closeModal.addEventListener('click', () => {
        cartModal.style.display = 'none';
    });

    // Close modal if outside click
    window.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.style.display = 'none';
        }
    });

    // Checkout button action
    checkoutBtn.addEventListener('click', () => {
        alert('Thank you for your purchase!');
        cartItems = [];
        renderCart();
        cartModal.style.display = 'none';
    });

    // Handle Add to Cart button clicks
    productsContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('buy-btn')) {
            const productId = parseInt(e.target.getAttribute('data-id'));
            addToCart(productId);
        }
    });

    // Search products
    searchInput.addEventListener('input', (e) => {
        renderProducts(e.target.value);
    });

    // Cart button bounce animation
    function animateCartBtn() {
        cartBtn.classList.add('cart-bounce');
        setTimeout(() => {
            cartBtn.classList.remove('cart-bounce');
        }, 600);
    }

    // Initial render
    renderProducts();
    renderCart();
});
