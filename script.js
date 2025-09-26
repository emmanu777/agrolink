// Global variables
let userRole = null;
let currentSection = null;
let products = [];
let currentUser = null;
let cart = []; // ADDED: Global cart array for buyer
let selectedProduct = null;

// Kerala districts for comprehensive weather coverage
const keralaDistricts = [
    'Thiruvananthapuram', 'Kollam', 'Pathanamthitta', 'Alappuzha', 'Kottayam',
    'Idukku', 'Ernakulam', 'Thrissur', 'Palakkad', 'Malappuram',
    'Kozhikode', 'Wayanad', 'Kannur', 'Kasaragod'
];

// Initialize app when DOM loads
document.addEventListener('DOMContentLoaded', () => {
    console.log('AgroLink 360° initialized');
    loadSampleData();
    setupEventListeners();
});

// Core navigation functions
function showLogin() {
    document.getElementById('loginModal').classList.remove('hidden');
}

function hideLogin() {
    document.getElementById('loginModal').classList.add('hidden');
}

function scrollToFeatures() {
    showNotification('Features: All 14 Kerala districts weather • Direct farmer connections • Live market prices • Secure chat • Purchase tracking • Product reviews', 'info');
}

function chooseRole(role) {
    userRole = role;
    document.getElementById('roleModal').classList.add('hidden');
    document.getElementById('landingPage').classList.add('hidden');
    document.getElementById('dashboardPage').classList.remove('hidden');
    renderSidebar();
    showWelcome();
    showNotification(`Welcome to ${role} mode!`, 'success');
}

function backToRoleSelect() {
    document.getElementById('dashboardPage').classList.add('hidden');
    document.getElementById('roleModal').classList.remove('hidden');
    userRole = null;
    currentSection = null;
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.getElementById('notification');
    const messageElement = document.getElementById('notificationMessage');
    
    messageElement.textContent = message;
    notification.className = `notification notification-${type}`;
    notification.classList.remove('hidden');
    
    // Auto hide after 5 seconds
    setTimeout(() => {
        closeNotification();
    }, 5000);
}

function closeNotification() {
    document.getElementById('notification').classList.add('hidden');
}

// Setup event listeners
function setupEventListeners() {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            const error = document.getElementById('error');

            // Enhanced password validation
            const regex = /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,}$/;
            if (!regex.test(password)) {
                error.textContent = 'Password must be 8+ characters with 1 uppercase and 1 special character';
                return;
            }

            currentUser = { 
                username, 
                loginTime: new Date(),
                purchases: [],
                listings: []
            };
            error.textContent = '';
            hideLogin();
            document.getElementById('roleModal').classList.remove('hidden');
        });
    }
}

// Load enhanced sample data with more products - RESTORED/ADDED
function loadSampleData() {
    products = [
        {
            id: 'p1',
            name: 'Organic Tomatoes',
            category: 'Vegetables',
            price: 45,
            quantity: 50,
            unit: 'kg',
            farmer: 'Kumar Farm',
            location: 'Kochi, Kerala',
            contact: '9876543210',
            image: '🍅',
            dateAdded: new Date().toISOString(),
            description: 'Fresh organic tomatoes grown without pesticides. Rich in vitamins and perfect for cooking.',
            rating: 4.8,
            reviews: 24
        },
        {
            id: 'p2',
            name: 'Fresh Coconuts',
            category: 'Fruits',
            price: 30,
            quantity: 100,
            unit: 'pieces',
            farmer: 'Coastal Palms',
            location: 'Alappuzha, Kerala',
            contact: '9876543211',
            image: '🥥',
            dateAdded: new Date().toISOString(),
            description: 'Fresh tender coconuts from coastal farms. Perfect for drinking and cooking.',
            rating: 4.9,
            reviews: 18
        },
        {
            id: 'p3',
            name: 'Aromatic Rice',
            category: 'Crops',
            price: 60,
            quantity: 200,
            unit: 'kg',
            farmer: 'Paddy Fields Co.',
            location: 'Thrissur, Kerala',
            contact: '9876543212',
            image: '🌾',
            dateAdded: new Date().toISOString(),
            description: 'Premium quality aromatic rice from Kerala paddy fields. Long grain and fragrant.',
            rating: 4.7,
            reviews: 32
        },
        {
            id: 'p4',
            name: 'Green Spinach',
            category: 'Vegetables',
            price: 35,
            quantity: 25,
            unit: 'kg',
            farmer: 'Green Valley Farm',
            location: 'Wayanad, Kerala',
            contact: '9876543213',
            image: '🥬',
            dateAdded: new Date().toISOString(),
            description: 'Fresh green spinach rich in iron and vitamins. Grown in the hills of Wayanad.',
            rating: 4.6,
            reviews: 15
        },
        {
            id: 'p5',
            name: 'Ripe Mangoes',
            category: 'Fruits',
            price: 80,
            quantity: 40,
            unit: 'kg',
            farmer: 'Tropical Orchards',
            location: 'Kannur, Kerala',
            contact: '9876543214',
            image: '🥭',
            dateAdded: new Date().toISOString(),
            description: 'Sweet and juicy mangoes from Kerala. Perfect for eating fresh or making desserts.',
            rating: 4.9,
            reviews: 28
        },
        {
            id: 'p6',
            name: 'Black Pepper',
            category: 'Spices',
            price: 800,
            quantity: 10,
            unit: 'kg',
            farmer: 'Spice Gardens',
            location: 'Idukki, Kerala',
            contact: '9876543215',
            image: '🌶',
            dateAdded: new Date().toISOString(),
            description: 'Premium Kerala black pepper. Known worldwide for its quality and flavor.',
            rating: 4.8,
            reviews: 12
        }
    ];
}

// Sidebar rendering with enhanced design - UPDATED for Cart
function renderSidebar() {
    const sidebarNav = document.getElementById('sidebarNav');
    const sidebarTitle = document.getElementById('sidebarTitle');
    
    if (userRole === 'farmer') {
        sidebarTitle.innerHTML = 'Farmer Dashboard';
        sidebarNav.innerHTML = `
            <button class="nav-item" onclick="showSection('weather')">
                <span class="nav-icon">🌦</span> Weather Updates
            </button>
            <button class="nav-item" onclick="showSection('sell')">
                <span class="nav-icon">📦</span> Sell Products
            </button>
            <button class="nav-item" onclick="showSection('myProducts')">
                <span class="nav-icon">📋</span> My Products
            </button>
            <button class="nav-item" onclick="showSection('marketPrices')">
                <span class="nav-icon">💹</span> Market Prices
            </button>
            <button class="nav-item back" onclick="backToRoleSelect()">
                <span class="nav-icon">⬅</span> Change Mode
            </button>
        `;
    } else if (userRole === 'buyer') {
        sidebarTitle.innerHTML = 'Buyer Dashboard';
        sidebarNav.innerHTML = `
            <button class="nav-item" onclick="showSection('browse')">
                <span class="nav-icon">🔍</span> Browse All
            </button>
            <button class="nav-item" onclick="showSection('vegetables')">
                <span class="nav-icon">🥕</span> Vegetables
            </button>
            <button class="nav-item" onclick="showSection('fruits')">
                <span class="nav-icon">🍎</span> Fruits
            </button>
            <button class="nav-item" onclick="showSection('crops')">
                <span class="nav-icon">🌾</span> Crops
            </button>
            <button class="nav-item" onclick="showSection('spices')">
                <span class="nav-icon">🌶</span> Spices
            </button>
            <button class="nav-item" onclick="showSection('cart')">
                <span class="nav-icon">🛒</span> Shopping Cart (${cart.length})
            </button>
            <button class="nav-item" onclick="showSection('chat')">
                <span class="nav-icon">💬</span> Chat Room
            </button>
            <button class="nav-item back" onclick="backToRoleSelect()">
                <span class="nav-icon">⬅</span> Change Mode
            </button>
        `;
    }
}

// Show welcome screen with enhanced visuals
function showWelcome() {
    updateActiveNav(null);
    const mainContent = document.getElementById('mainContent');
    const contentTitle = document.getElementById('contentTitle');
    const contentSubtitle = document.getElementById('contentSubtitle');

    if (userRole === 'farmer') {
        contentTitle.innerHTML = 'Welcome, Farmer!';
        contentSubtitle.innerHTML = 'Manage your farm operations with our comprehensive tools';
        mainContent.innerHTML = `
            <div class="content-card welcome-card">
                <div class="welcome-content">
                    <div class="welcome-icon">🌾</div>
                    <h3>Your Farming Hub</h3>
                    <p>Access weather updates for all Kerala districts, sell your products, and get live market insights.</p>
                    
                    <div class="stats-grid">
                        <div class="stat-card">
                            <div class="stat-number">${products.filter(p => p.farmer?.includes(currentUser?.username || 'Farm')).length}</div>
                            <div class="stat-label">Your Products</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-number">14</div>
                            <div class="stat-label">Districts Covered</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-number">${products.length}</div>
                            <div class="stat-label">Total Listings</div>
                        </div>
                    </div>

                    <div class="quick-actions">
                        <button class="quick-btn" onclick="showSection('weather')">
                            <span>🌦</span> Check Weather
                        </button>
                        <button class="quick-btn" onclick="showSection('sell')">
                            <span>📦</span> Sell Product
                        </button>
                    </div>
                </div>
            </div>
        `;
    } else {
        contentTitle.innerHTML = 'Welcome, Buyer!';
        contentSubtitle.innerHTML = 'Discover fresh produce directly from local farms';
        mainContent.innerHTML = `
            <div class="content-card welcome-card">
                <div class="welcome-content">
                    <div class="welcome-icon">🥬</div>
                    <h3>Fresh from Kerala Farms</h3>
                    <p>Browse fresh products, connect with farmers, and source quality produce directly.</p>
                    
                    <div class="stats-grid">
                        <div class="stat-card">
                            <div class="stat-number">${products.length}</div>
                            <div class="stat-label">Products Available</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-number">${new Set(products.map(p => p.farmer)).size}</div>
                            <div class="stat-label">Active Farmers</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-number">${new Set(products.map(p => p.category)).size}</div>
                            <div class="stat-label">Categories</div>
                        </div>
                    </div>

                    <div class="quick-actions">
                        <button class="quick-btn" onclick="showSection('browse')">
                            <span>🔍</span> Browse All
                        </button>
                        <button class="quick-btn" onclick="showSection('vegetables')">
                            <span>🥕</span> Vegetables
                        </button>
                    </div>
                </div>
            </div>
        `;
    }
}

// Section management - UPDATED for Cart
function showSection(section) {
    updateActiveNav(section);
    currentSection = section;
    
    switch (section) {
        case 'weather':
            showWeatherSection();
            break;
        case 'sell':
            showSellSection();
            break;
        case 'myProducts':
            showMyProductsSection();
            break;
        case 'marketPrices':
            showMarketPricesSection();
            break;
        case 'browse':
            showBrowseSection();
            break;
        case 'vegetables':
            showCategorySection('Vegetables');
            break;
        case 'fruits':
            showCategorySection('Fruits');
            break;
        case 'crops':
            showCategorySection('Crops');
            break;
        case 'spices':
            showCategorySection('Spices');
            break;
        case 'cart':
            showCartSection();
            break;
        case 'chat':
            showChatSection();
            break;
        default:
            showWelcome();
    }
}

function updateActiveNav(activeSection) {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.classList.remove('active');
    });
    
    if (activeSection) {
        const activeItem = document.querySelector(`[onclick="showSection('${activeSection}')"]`);
        if (activeItem) {
            activeItem.classList.add('active');
        }
    }
}

// Enhanced weather section with all Kerala districts
function showWeatherSection() {
    const contentTitle = document.getElementById('contentTitle');
    const contentSubtitle = document.getElementById('contentSubtitle');
    const mainContent = document.getElementById('mainContent');

    contentTitle.innerHTML = 'Weather Updates';
    contentSubtitle.innerHTML = 'Get real-time weather data for all Kerala districts';

    mainContent.innerHTML = `
        <div class="content-card">
            <div class="weather-header">
                <h3>Select Your District</h3>
                <p>Get detailed weather information for better farming decisions</p>
            </div>
            
            <div class="district-selector">
                <select id="districtSelect" class="weather-select">
                    <option value="">Choose a district...</option>
                    ${keralaDistricts.map(district => 
                        `<option value="${district}">${district}</option>`
                    ).join('')}
                </select>
                <button class="weather-btn" onclick="getWeatherData()">
                    <span>🌤</span> Get Weather Data
                </button>
            </div>
            
            <div id="weatherResults" class="weather-results"></div>
        </div>
    `;
}

function getWeatherData() {
    const district = document.getElementById('districtSelect').value;
    if (!district) {
        showNotification('Please select a district first', 'warning');
        return;
    }

    const resultsDiv = document.getElementById('weatherResults');
    resultsDiv.innerHTML = '<div class="loading-weather">Getting weather data for ' + district + '...</div>';

    // Simulate API call with realistic weather data
    setTimeout(() => {
        const weatherData = {
            temperature: Math.round(Math.random() * 8 + 24), // 24-32°C
            humidity: Math.round(Math.random() * 20 + 70), // 70-90%
            windSpeed: Math.round(Math.random() * 10 + 5), // 5-15 km/h
            condition: ['Clear Sky', 'Partly Cloudy', 'Cloudy', 'Light Rain', 'Heavy Rain'][Math.floor(Math.random() * 5)],
            rainfall: Math.round(Math.random() * 20), // 0-20mm
            uvIndex: Math.round(Math.random() * 5 + 3), // 3-8
            visibility: Math.round(Math.random() * 5 + 8) // 8-13 km
        };

        const recommendations = getWeatherRecommendations(weatherData);

        resultsDiv.innerHTML = `
            <div class="weather-card-detailed">
                <div class="weather-main">
                    <div class="weather-location">
                        <h3>${district}, Kerala</h3>
                        <p>Last updated: ${new Date().toLocaleString()}</p>
                    </div>
                    <div class="weather-temp">
                        <span class="temp-value">${weatherData.temperature}°C</span>
                        <span class="weather-condition">${weatherData.condition}</span>
                    </div>
                </div>

                <div class="weather-details-grid">
                    <div class="weather-detail">
                        <span class="detail-icon">💧</span>
                        <span class="detail-label">Humidity</span>
                        <span class="detail-value">${weatherData.humidity}%</span>
                    </div>
                    <div class="weather-detail">
                        <span class="detail-icon">💨</span>
                        <span class="detail-label">Wind Speed</span>
                        <span class="detail-value">${weatherData.windSpeed} km/h</span>
                    </div>
                    <div class="weather-detail">
                        <span class="detail-icon">🌧</span>
                        <span class="detail-label">Rainfall</span>
                        <span class="detail-value">${weatherData.rainfall} mm</span>
                    </div>
                    <div class="weather-detail">
                        <span class="detail-icon">☀</span>
                        <span class="detail-label">UV Index</span>
                        <span class="detail-value">${weatherData.uvIndex}/10</span>
                    </div>
                    <div class="weather-detail">
                        <span class="detail-icon">👁</span>
                        <span class="detail-label">Visibility</span>
                        <span class="detail-value">${weatherData.visibility} km</span>
                    </div>
                </div>

                <div class="farming-recommendations">
                    <h4>Farming Recommendations</h4>
                    <div class="recommendations-list">
                        ${recommendations.map(rec => `
                            <div class="recommendation">
                                <span class="rec-icon">${rec.icon}</span>
                                <span class="rec-text">${rec.text}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
        
        showNotification(`Weather data loaded for ${district}!`, 'success');
    }, 1500);
}

function getWeatherRecommendations(weather) {
    const recommendations = [];
    
    if (weather.condition.includes('Rain')) {
        recommendations.push({
            icon: '🚫',
            text: 'Avoid outdoor activities and protect crops from excess water'
        });
        recommendations.push({
            icon: '🏠',
            text: 'Good time for indoor farm management tasks'
        });
    } else if (weather.condition.includes('Clear')) {
        recommendations.push({
            icon: '🌱',
            text: 'Perfect conditions for planting and harvesting'
        });
        recommendations.push({
            icon: '💧',
            text: 'Ensure adequate irrigation for crops'
        });
    }
    
    if (weather.humidity > 85) {
        recommendations.push({
            icon: '🦠',
            text: 'Watch for fungal diseases due to high humidity'
        });
    }
    
    if (weather.temperature > 30) {
        recommendations.push({
            icon: '🌡',
            text: 'Provide shade for sensitive crops'
        });
    }
    
    return recommendations;
}

// ADDED/MODIFIED: Shopping Cart Operations
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingCartItem = cart.find(item => item.product.id === productId);

    if (existingCartItem) {
        if (existingCartItem.quantity < product.quantity) {
            existingCartItem.quantity++;
            showNotification(`${product.name} quantity updated in cart!`, 'info');
        } else {
            showNotification(`Cannot add more. Only ${product.quantity} ${product.unit} available.`, 'warning');
            return;
        }
    } else {
        cart.push({
            product: product,
            quantity: 1,
            cartId: 'c' + Date.now() + product.id // Unique ID for cart item
        });
        showNotification(`${product.name} added to cart!`, 'success');
    }
    renderSidebar(); // Update cart count in sidebar
}

function updateCartQuantity(cartId, delta) {
    const item = cart.find(i => i.cartId === cartId);
    if (!item) return;

    const newQuantity = item.quantity + delta;
    
    if (newQuantity < 1) {
        removeFromCart(cartId);
        return;
    }

    if (newQuantity > item.product.quantity) {
        showNotification(`Cannot add more. Only ${item.product.quantity} ${item.product.unit} available.`, 'warning');
        return;
    }

    item.quantity = newQuantity;
    showNotification(`${item.product.name} quantity updated!`, 'info');
    renderCart(); // Re-render the cart section to show updated totals/quantities
    renderSidebar();
}

function removeFromCart(cartId) {
    const initialLength = cart.length;
    cart = cart.filter(item => item.cartId !== cartId);
    if (cart.length < initialLength) {
        showNotification('Item removed from cart.', 'error');
        renderCart();
        renderSidebar();
    }
}

function showCartSection() {
    const contentTitle = document.getElementById('contentTitle');
    const contentSubtitle = document.getElementById('contentSubtitle');
    const mainContent = document.getElementById('mainContent');

    contentTitle.innerHTML = 'Shopping Cart';
    contentSubtitle.innerHTML = 'Review your selected items before checkout';

    mainContent.innerHTML = `
        <div class="content-card">
            <div id="cartContent"></div>
        </div>
    `;
    renderCart();
}

function renderCart() {
    const cartContent = document.getElementById('cartContent');

    if (cart.length === 0) {
        cartContent.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">🛒</div>
                <h3>Your Cart is Empty</h3>
                <p>Start browsing to add fresh produce to your cart!</p>
                <button class="btn-primary" onclick="showSection('browse')">
                    <span>🔍</span> Start Shopping
                </button>
            </div>
        `;
        return;
    }

    let subtotal = 0;
    const cartItemsHtml = cart.map(item => {
        const itemTotal = item.product.price * item.quantity;
        subtotal += itemTotal;
        return `
            <div class="cart-item-card">
                <div class="item-details">
                    <span class="item-image">${item.product.image}</span>
                    <div class="item-info">
                        <h4>${item.product.name}</h4>
                        <p>From: ${item.product.farmer}</p>
                        <p>Price: ₹${item.product.price}/${item.product.unit}</p>
                    </div>
                </div>
                <div class="item-controls">
                    <div class="quantity-control">
                        <button class="qty-btn" onclick="updateCartQuantity('${item.cartId}', -1)">-</button>
                        <input type="number" value="${item.quantity}" min="1" max="${item.product.quantity}" readonly>
                        <button class="qty-btn" onclick="updateCartQuantity('${item.cartId}', 1)">+</button>
                    </div>
                    <div class="item-total">
                        <strong>Total: ₹${itemTotal}</strong>
                    </div>
                    <button class="btn-remove" onclick="removeFromCart('${item.cartId}')">Remove</button>
                </div>
            </div>
        `;
    }).join('');

    // Assuming a fixed delivery fee for now
    const deliveryFee = 50;
    const total = subtotal + deliveryFee;

    cartContent.innerHTML = `
        <div class="cart-layout">
            <div class="cart-items-list">
                ${cartItemsHtml}
            </div>
            <div class="cart-summary-box">
                <h3>Order Summary</h3>
                <div class="summary-line">
                    <span>Subtotal (${cart.length} items):</span>
                    <span>₹${subtotal}</span>
                </div>
                <div class="summary-line">
                    <span>Delivery Charges:</span>
                    <span>₹${deliveryFee}</span>
                </div>
                <hr>
                <div class="summary-line total-line">
                    <strong>Estimated Total:</strong>
                    <strong>₹${total}</strong>
                </div>
                <p class="disclaimer">Taxes calculated at checkout.</p>
                <button class="btn-purchase" onclick="checkout()">
                    <span>💸</span> Proceed to Checkout
                </button>
            </div>
        </div>
    `;
}

function checkout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'warning');
        return;
    }

    // Process the cart items
    let totalAmount = 0;
    const newPurchases = [];
    const productsToUpdate = [];

    cart.forEach(item => {
        const itemTotal = item.product.price * item.quantity;
        totalAmount += itemTotal;
        
        // Prepare purchase record
        newPurchases.push({
            id: 'purchase_' + Date.now() + item.product.id,
            productName: item.product.name,
            quantity: item.quantity,
            unit: item.product.unit,
            price: item.product.price,
            farmer: item.product.farmer,
            totalAmount: itemTotal,
            deliveryType: 'Home Delivery', // Defaulting for simplicity in checkout process
            date: new Date(),
            status: 'pending'
        });

        // Prepare product quantity update
        productsToUpdate.push({
            productId: item.product.id,
            soldQuantity: item.quantity
        });
    });

    // Add fixed delivery fee for final total calculation
    const deliveryFee = 50;
    totalAmount += deliveryFee;

    // 1. Update user purchases
    if (currentUser) {
        currentUser.purchases.push(...newPurchases);
    }

    // 2. Update product quantities
    productsToUpdate.forEach(update => {
        const product = products.find(p => p.id === update.productId);
        if (product) {
            product.quantity -= update.soldQuantity;
        }
    });

    // 3. Remove products with 0 or less quantity
    products = products.filter(p => p.quantity > 0);

    // 4. Clear the cart
    cart = [];

    // Show success modal
    const successModal = document.getElementById('successModal');
    const successContent = document.getElementById('successContent');
    
    successContent.innerHTML = `
        <div class="success-details">
            <div class="success-icon">🎉</div>
            <h3>Checkout Successful!</h3>
            <div class="order-summary">
                <p><strong>Total Items:</strong> ${newPurchases.length}</p>
                <p><strong>Total Amount Paid:</strong> ₹${totalAmount}</p>
                <p><strong>Delivery:</strong> Home Delivery (within 3-5 days)</p>
            </div>
            <div class="next-steps">
                <h4>Next Steps:</h4>
                <ul>
                    <li>Farmers will be notified of your order</li>
                    <li>You'll receive delivery updates via chat</li>
                    <li>Thank you for supporting local farming!</li>
                </ul>
            </div>
        </div>
    `;

    document.getElementById('successModal').classList.remove('hidden');
    showNotification('Checkout successful! Your order has been placed.', 'success');
    renderSidebar(); // Update cart count
    showSection('browse'); // Redirect to browse section
}

// REMOVED/DEPRECATED: No direct buyProduct function. Use Add to Cart + Checkout flow.
function closePurchaseModal() {
    document.getElementById('purchaseModal').classList.add('hidden');
    selectedProduct = null;
}

function confirmPurchase() {
    // This function is for the old buy flow and is now deprecated.
    showNotification('Please use the "Add to Cart" and "Proceed to Checkout" flow.', 'warning');
}

function closeSuccessModal() {
    document.getElementById('successModal').classList.add('hidden');
}

// Enhanced sell section
function showSellSection() {
    const contentTitle = document.getElementById('contentTitle');
    const contentSubtitle = document.getElementById('contentSubtitle');
    const mainContent = document.getElementById('mainContent');

    contentTitle.innerHTML = 'Sell Your Products';
    contentSubtitle.innerHTML = 'List your farm products for buyers to discover';

    mainContent.innerHTML = `
        <div class="content-card">
            <div class="sell-header">
                <h3>Product Details</h3>
                <p>Fill in the details to list your product on AgroLink marketplace</p>
            </div>
            
            <form id="productForm" class="product-form" onsubmit="addProduct(event)">
                <div class="form-row">
                    <div class="form-group">
                        <label>Product Name</label>
                        <input type="text" id="productName" placeholder="e.g., Organic Tomatoes" required>
                    </div>
                    <div class="form-group">
                        <label>Category</label>
                        <select id="productCategory" required>
                            <option value="">Select category...</option>
                            <option value="Vegetables">Vegetables</option>
                            <option value="Fruits">Fruits</option>
                            <option value="Crops">Crops</option>
                            <option value="Spices">Spices</option>
                        </select>
                    </div>
                </div>
                
                <div class="form-row">
                    <div class="form-group">
                        <label>Price (₹)</label>
                        <input type="number" id="productPrice" placeholder="Price per unit" min="1" required>
                    </div>
                    <div class="form-group">
                        <label>Quantity</label>
                        <input type="number" id="productQuantity" placeholder="Available quantity" min="1" required>
                    </div>
                </div>
                
                <div class="form-row">
                    <div class="form-group">
                        <label>Unit</label>
                        <select id="productUnit" required>
                            <option value="kg">Kilograms (kg)</option>
                            <option value="pieces">Pieces</option>
                            <option value="liters">Liters</option>
                            <option value="tons">Tons</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Farm Location</label>
                        <input type="text" id="farmLocation" placeholder="e.g., Kochi, Kerala" required>
                    </div>
                </div>
                
                <div class="form-group">
                    <label>Product Description</label>
                    <textarea id="productDescription" placeholder="Describe your product quality, farming methods, etc." rows="4" required></textarea>
                </div>
                
                <div class="form-group">
                    <label>Contact Number</label>
                    <input type="tel" id="contactNumber" placeholder="Your contact number" required>
                </div>
                
                <button type="submit" class="btn-sell">
                    <span>📤</span> List Product for Sale
                </button>
            </form>
            
            <div id="sellResults" class="sell-results hidden"></div>
        </div>
    `;
}

function addProduct(event) {
    event.preventDefault();
    
    const newProduct = {
        id: 'p' + Date.now(),
        name: document.getElementById('productName').value,
        category: document.getElementById('productCategory').value,
        price: parseFloat(document.getElementById('productPrice').value),
        quantity: parseInt(document.getElementById('productQuantity').value),
        unit: document.getElementById('productUnit').value,
        farmer: currentUser?.username + ' Farm' || 'Local Farm',
        location: document.getElementById('farmLocation').value,
        contact: document.getElementById('contactNumber').value,
        description: document.getElementById('productDescription').value,
        image: getCategoryEmoji(document.getElementById('productCategory').value),
        dateAdded: new Date().toISOString(),
        rating: (Math.random() * 1 + 4).toFixed(1), // Random rating between 4.0-5.0
        reviews: Math.floor(Math.random() * 20) + 5 // Random reviews 5-25
    };
    
    products.push(newProduct);
    
    // Add to current user's listings
    if (currentUser) {
        currentUser.listings.push(newProduct.id);
    }
    
    // Show success message
    const resultsDiv = document.getElementById('sellResults');
    resultsDiv.innerHTML = `
        <div class="success-card">
            <div class="success-icon">✅</div>
            <h3>Product Listed Successfully!</h3>
            <div class="product-summary">
                <p><strong>Product:</strong> ${newProduct.name}</p>
                <p><strong>Category:</strong> ${newProduct.category}</p>
                <p><strong>Price:</strong> ₹${newProduct.price} per ${newProduct.unit}</p>
                <p><strong>Quantity:</strong> ${newProduct.quantity} ${newProduct.unit}</p>
            </div>
            <div class="next-steps-card">
                <h4>What happens next?</h4>
                <ul>
                    <li>Your product is now visible to all buyers</li>
                    <li>Buyers can contact you directly</li>
                    <li>You'll receive notifications for inquiries</li>
                    <li>Keep your contact number active</li>
                </ul>
            </div>
        </div>
    `;
    resultsDiv.classList.remove('hidden');
    
    showNotification('Product listed successfully!', 'success');
    document.getElementById('productForm').reset();
}

function getCategoryEmoji(category) {
    const emojiMap = {
        'Vegetables': '🥕',
        'Fruits': '🍎',
        'Crops': '🌾',
        'Spices': '🌶'
    };
    return emojiMap[category] || '📦';
}

// Enhanced browse section with purchase functionality
function showBrowseSection() {
    const contentTitle = document.getElementById('contentTitle');
    const contentSubtitle = document.getElementById('contentSubtitle');
    const mainContent = document.getElementById('mainContent');

    contentTitle.innerHTML = 'Browse All Products';
    contentSubtitle.innerHTML = 'Discover fresh produce from local farms across Kerala';

    if (products.length === 0) {
        mainContent.innerHTML = `
            <div class="content-card empty-state">
                <div class="empty-icon">📪</div>
                <h3>No Products Available</h3>
                <p>Check back later for fresh products from our farmers.</p>
            </div>
        `;
        return;
    }

    mainContent.innerHTML = `
        <div class="content-card">
            <div class="browse-header">
                <h3>Available Products</h3>
                <div class="sort-filter">
                    <select id="sortBy" onchange="sortProducts()">
                        <option value="newest">Newest First</option>
                        <option value="price-low">Price: Low to High</option>
                        <option value="price-high">Price: High to Low</option>
                        <option value="rating">Highest Rated</option>
                    </select>
                </div>
            </div>
            
            <div class="products-grid" id="productsGrid">
                ${renderProducts(products)}
            </div>
        </div>
    `;
}

function showCategorySection(category) {
    const contentTitle = document.getElementById('contentTitle');
    const contentSubtitle = document.getElementById('contentSubtitle');
    const mainContent = document.getElementById('mainContent');
    const filteredProducts = products.filter(p => p.category === category);
    
    contentTitle.innerHTML = `${category} Available`;
    contentSubtitle.innerHTML = `Freshly harvested ${category.toLowerCase()} directly from the farm`;

    if (filteredProducts.length === 0) {
        mainContent.innerHTML = `
            <div class="content-card empty-state">
                <div class="empty-icon">${getCategoryEmoji(category)}</div>
                <h3>No ${category} Available</h3>
                <p>Check back soon for new listings.</p>
                <button class="btn-primary" onclick="showSection('browse')">
                    <span>🔍</span> Browse All
                </button>
            </div>
        `;
        return;
    }

    mainContent.innerHTML = `
        <div class="content-card">
            <div class="browse-header">
                <h3>${category} Listings</h3>
                <div class="sort-filter">
                    <select id="sortBy" onchange="sortCategoryProducts('${category}')">
                        <option value="newest">Newest First</option>
                        <option value="price-low">Price: Low to High</option>
                        <option value="price-high">Price: High to Low</option>
                        <option value="rating">Highest Rated</option>
                    </select>
                </div>
            </div>
            
            <div class="products-grid" id="productsGrid">
                ${renderProducts(filteredProducts)}
            </div>
        </div>
    `;
}

// MODIFIED: 'Buy Now' removed, 'Add to Cart' and 'Contact' buttons remain.
function renderProducts(productsToRender) {
    return productsToRender.map(product => `
        <div class="product-card-enhanced">
            <div class="product-image">${product.image}</div>
            <div class="product-info">
                <div class="product-header">
                    <h4 class="product-name">${product.name}</h4>
                    <span class="product-category">${product.category}</span>
                </div>
                
                <div class="product-rating">
                    <span class="stars">${'⭐'.repeat(Math.floor(product.rating))}</span>
                    <span class="rating-text">${product.rating} (${product.reviews})</span>
                </div>
                
                <p class="product-description">${product.description.substring(0, 70)}...</p>
                
                <div class="product-details">
                    <div class="detail-item">
                        <span class="detail-label">Price:</span>
                        <span class="detail-value price">₹${product.price}/${product.unit}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Available:</span>
                        <span class="detail-value quantity">${product.quantity} ${product.unit}</span>
                    </div>
                    <div class="detail-item full-row">
                        <span class="detail-label">Farmer:</span>
                        <span class="detail-value">${product.farmer} (${product.location.split(',')[0]})</span>
                    </div>
                </div>
                
                <div class="product-actions-footer">
                    <button class="btn-primary-small" onclick="addToCart('${product.id}')">
                        <span>🛒</span> Add to Cart
                    </button>
                    <button class="btn-secondary-small" onclick="showNotification('Farmer Contact: ${product.contact}', 'info')">
                        <span>📞</span> Contact
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function sortProducts() {
    const sortBy = document.getElementById('sortBy').value;
    let productsToSort = [...products];

    switch (sortBy) {
        case 'newest':
            productsToSort.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
            break;
        case 'price-low':
            productsToSort.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            productsToSort.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            productsToSort.sort((a, b) => b.rating - a.rating);
            break;
    }

    document.getElementById('productsGrid').innerHTML = renderProducts(productsToSort);
}

function sortCategoryProducts(category) {
    const sortBy = document.getElementById('sortBy').value;
    let productsToSort = products.filter(p => p.category === category);

    switch (sortBy) {
        case 'newest':
            productsToSort.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
            break;
        case 'price-low':
            productsToSort.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            productsToSort.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            productsToSort.sort((a, b) => b.rating - a.rating);
            break;
    }

    document.getElementById('productsGrid').innerHTML = renderProducts(productsToSort);
}


function showMyProductsSection() {
    const contentTitle = document.getElementById('contentTitle');
    const contentSubtitle = document.getElementById('contentSubtitle');
    const mainContent = document.getElementById('mainContent');
    const farmerProducts = products.filter(p => p.farmer?.includes(currentUser?.username || 'Farm'));

    contentTitle.innerHTML = 'My Product Listings';
    contentSubtitle.innerHTML = 'Manage the products you have listed for sale';

    if (farmerProducts.length === 0) {
        mainContent.innerHTML = `
            <div class="content-card empty-state">
                <div class="empty-icon">📝</div>
                <h3>No Products Listed Yet</h3>
                <p>Start selling your produce now to reach more buyers!</p>
                <button class="btn-primary" onclick="showSection('sell')">
                    <span>📦</span> List a Product
                </button>
            </div>
        `;
        return;
    }

    mainContent.innerHTML = `
        <div class="content-card">
            <div class="products-list-table">
                <table>
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Available Qty</th>
                            <th>Date Added</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${farmerProducts.map(p => `
                            <tr>
                                <td>${p.image} ${p.name}</td>
                                <td>${p.category}</td>
                                <td>₹${p.price}/${p.unit}</td>
                                <td>${p.quantity} ${p.unit}</td>
                                <td>${new Date(p.dateAdded).toLocaleDateString()}</td>
                                <td>
                                    <button class="btn-secondary-small" onclick="showNotification('Simulating Edit for ${p.name}', 'info')">Edit</button>
                                    <button class="btn-remove" onclick="removeProduct('${p.id}')">Remove</button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function removeProduct(productId) {
    const productName = products.find(p => p.id === productId)?.name || 'Product';
    products = products.filter(p => p.id !== productId);
    
    if (currentUser) {
        currentUser.listings = currentUser.listings.filter(id => id !== productId);
    }
    
    showNotification(`${productName} removed from your listings.`, 'success');
    showMyProductsSection(); // Refresh the section
}

function showMarketPricesSection() {
    const contentTitle = document.getElementById('contentTitle');
    const contentSubtitle = document.getElementById('contentSubtitle');
    const mainContent = document.getElementById('mainContent');

    contentTitle.innerHTML = 'Live Market Prices';
    contentSubtitle.innerHTML = 'Check the average market rate for key commodities';

    const marketData = [
        { commodity: 'Coconut', avgPrice: 35, unit: 'piece', trend: 'up' },
        { commodity: 'Black Pepper', avgPrice: 780, unit: 'kg', trend: 'down' },
        { commodity: 'Cardamom', avgPrice: 1200, unit: 'kg', trend: 'up' },
        { commodity: 'Robusta Coffee', avgPrice: 180, unit: 'kg', trend: 'stable' },
        { commodity: 'Banana (Nendran)', avgPrice: 40, unit: 'kg', trend: 'stable' },
        { commodity: 'Tapioca', avgPrice: 25, unit: 'kg', trend: 'down' }
    ];

    mainContent.innerHTML = `
        <div class="content-card">
            <div class="market-header">
                <h3>Key Kerala Agricultural Commodities</h3>
                <p>Data simulated from last 7 days of average trading prices.</p>
            </div>
            <div class="market-prices-grid">
                ${marketData.map(item => `
                    <div class="market-card">
                        <div class="commodity-name">
                            <span class="icon">${item.commodity.includes('Pepper') || item.commodity.includes('Cardamom') ? '🌶' : item.commodity.includes('Coconut') ? '🥥' : '🍌'}</span>
                            <h4>${item.commodity}</h4>
                        </div>
                        <div class="price-info">
                            <span class="price-value">₹${item.avgPrice}</span>
                            <span class="price-unit">/${item.unit}</span>
                        </div>
                        <div class="price-trend trend-${item.trend}">
                            <span class="trend-icon">${item.trend === 'up' ? '▲' : item.trend === 'down' ? '▼' : '▬'}</span>
                            <span class="trend-text">${item.trend.charAt(0).toUpperCase() + item.trend.slice(1)}</span>
                        </div>
                    </div>
                `).join('')}
            </div>
            <div class="market-notes">
                <p><strong>Note:</strong> These are indicative prices. Actual transaction prices may vary based on location, quality, and volume.</p>
            </div>
        </div>
    `;
}

// Simple Chat Room Simulation
function showChatSection() {
    const contentTitle = document.getElementById('contentTitle');
    const contentSubtitle = document.getElementById('contentSubtitle');
    const mainContent = document.getElementById('mainContent');

    contentTitle.innerHTML = 'Secure Chat Room';
    contentSubtitle.innerHTML = 'Directly connect with farmers or buyers';

    mainContent.innerHTML = `
        <div class="content-card chat-card">
            <div class="chat-sidebar">
                <h3>Chats</h3>
                <div class="chat-contact active">
                    <span class="contact-avatar">🧑‍🌾</span>
                    <div class="contact-info">
                        <strong>Kumar Farm</strong>
                        <p class="last-message">Regarding your tomato order...</p>
                    </div>
                </div>
                <div class="chat-contact">
                    <span class="contact-avatar">🍎</span>
                    <div class="contact-info">
                        <strong>Coastal Palms</strong>
                        <p class="last-message">Coconut price inquiry.</p>
                    </div>
                </div>
                <div class="chat-contact">
                    <span class="contact-avatar">💰</span>
                    <div class="contact-info">
                        <strong>Admin Support</strong>
                        <p class="last-message">Your account verified.</p>
                    </div>
                </div>
            </div>
            <div class="chat-main">
                <div class="chat-header">
                    <h4>Chatting with Kumar Farm</h4>
                    <span class="chat-status">🟢 Online</span>
                </div>
                <div class="chat-messages" id="chatMessages">
                    <div class="message incoming">
                        <p>Hello! I'm interested in buying 10kg of your organic tomatoes. Are they available for delivery in Ernakulam?</p>
                        <span class="message-time">9:00 AM</span>
                    </div>
                    <div class="message outgoing">
                        <p>Good morning! Yes, 10kg is available. Delivery to Ernakulam is possible, there's a small charge. Please confirm the delivery type on the purchase form.</p>
                        <span class="message-time">9:05 AM</span>
                    </div>
                    <div class="message incoming">
                        <p>Great, thank you! I'll place the order now.</p>
                        <span class="message-time">9:15 AM</span>
                    </div>
                </div>
                <div class="chat-input">
                    <input type="text" id="chatInput" placeholder="Type your message here..." onkeypress="handleChatInput(event)">
                    <button class="btn-send" onclick="sendChatMessage()">Send</button>
                </div>
            </div>
        </div>
    `;
}

function sendChatMessage() {
    const chatInput = document.getElementById('chatInput');
    const chatMessages = document.getElementById('chatMessages');
    const messageText = chatInput.value.trim();

    if (messageText) {
        const newMessage = document.createElement('div');
        newMessage.className = 'message outgoing';
        newMessage.innerHTML = `
            <p>${messageText}</p>
            <span class="message-time">${new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
        `;
        chatMessages.appendChild(newMessage);
        chatInput.value = '';
        chatMessages.scrollTop = chatMessages.scrollHeight;

        // Simple simulated response
        setTimeout(() => {
            const reply = document.createElement('div');
            reply.className = 'message incoming';
            reply.innerHTML = `
                <p>Acknowledgement: Message received. Thank you!</p>
                <span class="message-time">${new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
            `;
            chatMessages.appendChild(reply);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 1500);
    }
}

function handleChatInput(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}
// End of file