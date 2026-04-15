document.addEventListener('DOMContentLoaded', function() {
    // Password toggle functionality
    const togglePassword = document.querySelector('#togglePassword');
    const password = document.querySelector('#password');
    
    if (togglePassword && password) {
        togglePassword.addEventListener('click', function() {
            const type = password.getAttribute('type') === 'password' ? 'text' : 'password';
            password.setAttribute('type', type);
            this.classList.toggle('fa-eye');
            this.classList.toggle('fa-eye-slash');
        });
    }

    // Form submission
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const loginText = document.getElementById('loginText');
            const loginSpinner = document.getElementById('loginSpinner');
            const submitBtn = this.querySelector('button[type="submit"]');
            
            // Show loading state
            loginText.textContent = 'Authenticating...';
            loginSpinner.classList.remove('d-none');
            submitBtn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                // Reset form
                loginText.textContent = 'Login';
                loginSpinner.classList.add('d-none');
                submitBtn.disabled = false;
                
                // Show success message
                alert('Login functionality would connect to your backend here');
            }, 1500);
        });
    }

    // Theme toggle functionality
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        // Check for saved theme preference
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.body.classList.toggle('dark-mode', savedTheme === 'dark');
        updateThemeIcon(savedTheme);

        themeToggle.addEventListener('click', function() {
            const isDark = document.body.classList.toggle('dark-mode');
            const theme = isDark ? 'dark' : 'light';
            localStorage.setItem('theme', theme);
            updateThemeIcon(theme);
        });
    }

    function updateThemeIcon(theme) {
        const icon = theme === 'dark' ? 'fa-sun' : 'fa-moon';
        themeToggle.innerHTML = `<i class="fas ${icon}"></i>`;
    }
});

// Password toggle for confirm password field
const toggleConfirmPassword = document.querySelector('#toggleConfirmPassword');
const confirmPassword = document.querySelector('#confirmPassword');
    
if (toggleConfirmPassword && confirmPassword) {
    toggleConfirmPassword.addEventListener('click', function() {
        const type = confirmPassword.getAttribute('type') === 'password' ? 'text' : 'password';
        confirmPassword.setAttribute('type', type);
        this.classList.toggle('fa-eye');
        this.classList.toggle('fa-eye-slash');
    });
}

// Password strength indicator
const passwordInput = document.getElementById('password');
if (passwordInput) {
    passwordInput.addEventListener('input', function() {
        // You can implement password strength logic here
        // Example: check length, special chars, etc.
    });
}

// Form submission
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const registerText = document.getElementById('registerText');
        const registerSpinner = document.getElementById('registerSpinner');
        const submitBtn = this.querySelector('button[type="submit"]');
        
        // Validate passwords match
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        
        if (password !== confirmPassword) {
            alert('Passwords do not match');
            return;
        }
        
        // Show loading state
        registerText.textContent = 'Creating account...';
        registerSpinner.classList.remove('d-none');
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            // Reset form
            registerText.textContent = 'Sign Up';
            registerSpinner.classList.add('d-none');
            submitBtn.disabled = false;
            
            // Show success message
            alert('Registration successful! Redirecting to login...');
            // window.location.href = 'login.html';
        }, 1500);
    });
}

// Forgot Password Form Submission
const forgotPasswordForm = document.getElementById('forgotPasswordForm');
if (forgotPasswordForm) {
    forgotPasswordForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const submitText = document.getElementById('submitText');
        const submitSpinner = document.getElementById('submitSpinner');
        const submitBtn = this.querySelector('button[type="submit"]');
        
        // Show loading state
        submitText.textContent = 'Sending link...';
        submitSpinner.classList.remove('d-none');
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            // Create success message element if it doesn't exist
            let successMessage = this.querySelector('.success-message');
            if (!successMessage) {
                successMessage = document.createElement('div');
                successMessage.className = 'success-message';
                successMessage.innerHTML = `
                    <i class="fas fa-check-circle text-success me-2"></i>
                    <span>Password reset link has been sent to your email address.</span>
                `;
                this.insertBefore(successMessage, this.firstChild);
            }
            
            // Show success message
            successMessage.style.display = 'block';
            
            // Reset form
            submitText.textContent = 'Send Reset Link';
            submitSpinner.classList.add('d-none');
            submitBtn.disabled = false;
            
            // In a real app, you would redirect or handle the response
        }, 1500);
    });
}

// Profile Page Specific Interactions
document.addEventListener('DOMContentLoaded', function() {
    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // You can add more profile-specific interactions here
    // For example, handling appointment clicks or activity item clicks
});

// Profile Form Submission
const profileForm = document.getElementById('profileForm');
if (profileForm) {
    profileForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const saveText = document.getElementById('saveText');
        const saveSpinner = document.getElementById('saveSpinner');
        const submitBtn = this.querySelector('button[type="submit"]');
        
        // Show loading state
        saveText.textContent = 'Saving...';
        saveSpinner.classList.remove('d-none');
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            // Reset form
            saveText.textContent = 'Save Changes';
            saveSpinner.classList.add('d-none');
            submitBtn.disabled = false;
            
            // Show success message
            alert('Profile updated successfully!');
        }, 1500);
    });
}

// Report Details Page Interactions
document.addEventListener('DOMContentLoaded', function() {
    // Cancel Appointment Confirmation
    const cancelBtn = document.querySelector('.btn-link.text-danger');
    if (cancelBtn) {
        cancelBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (confirm('Are you sure you want to cancel this appointment?')) {
                // Handle cancellation logic
                alert('Appointment cancelled successfully');
                // window.location.href = 'appointments.html';
            }
        });
    }

    // Join Meeting Button
    const joinBtn = document.querySelector('.btn-danger .fa-video').closest('button');
    if (joinBtn) {
        joinBtn.addEventListener('click', function() {
            // Handle join meeting logic
            console.log('Joining meeting...');
            // window.open('meeting-link', '_blank');
        });
    }
});

// Past Appointments Page Interactions
document.addEventListener('DOMContentLoaded', function() {
    // Make table rows clickable
    const tableRows = document.querySelectorAll('.table tbody tr');
    tableRows.forEach(row => {
        row.addEventListener('click', function(e) {
            // Don't trigger if clicking on the View button
            if (!e.target.closest('.btn')) {
                const viewBtn = this.querySelector('.btn');
                if (viewBtn) {
                    window.location.href = viewBtn.getAttribute('href');
                }
            }
        });
    });

    // For mobile responsive tables
    if (window.innerWidth < 576) {
        const tableCells = document.querySelectorAll('.table td');
        const headers = ['Date', 'Time', 'Astrologer', 'Service Type', 'Details'];
        
        tableCells.forEach((cell, index) => {
            cell.setAttribute('data-label', headers[index % headers.length]);
        });
    }
});

// Checkout Page Interactions
document.addEventListener('DOMContentLoaded', function() {
    // Credit card input formatting
    const cardNumber = document.getElementById('cardNumber');
    if (cardNumber) {
        cardNumber.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
            let formatted = value.replace(/(\d{4})/g, '$1 ').trim();
            e.target.value = formatted.substring(0, 19);
        });
    }

    // Expiry date formatting
    const expiryDate = document.getElementById('expiryDate');
    if (expiryDate) {
        expiryDate.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 2) {
                value = value.substring(0, 2) + '/' + value.substring(2, 4);
            }
            e.target.value = value.substring(0, 5);
        });
    }

    // CVV formatting
    const cvv = document.getElementById('cvv');
    if (cvv) {
        cvv.addEventListener('input', function(e) {
            e.target.value = e.target.value.replace(/\D/g, '').substring(0, 4);
        });
    }
});

// Appointment Page Interactions
document.addEventListener('DOMContentLoaded', function() {
    // Service selection
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('click', function() {
            serviceCards.forEach(c => c.classList.remove('selected'));
            this.classList.add('selected');
        });
    });

    // Astrologer selection
    const astrologerCards = document.querySelectorAll('.astrologer-card');
    astrologerCards.forEach(card => {
        card.addEventListener('click', function() {
            astrologerCards.forEach(c => c.classList.remove('selected'));
            this.classList.add('selected');
        });
    });

    // Date selection
    const dates = document.querySelectorAll('.calendar-dates .date');
    dates.forEach(date => {
        date.addEventListener('click', function() {
            // Remove selected class from all dates in both calendars
            document.querySelectorAll('.calendar-dates .date').forEach(d => {
                d.classList.remove('selected');
            });
            this.classList.add('selected');
        });
    });

    // Time slot selection
    const timeSlots = document.querySelectorAll('.time-slot');
    timeSlots.forEach(slot => {
        slot.addEventListener('click', function() {
            timeSlots.forEach(s => s.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Form submission would go here
    // You would collect all selected options and submit them
});

document.addEventListener('DOMContentLoaded', function() {
    // Sample product data
    const products = [
        {
            id: 1,
            name: "Birth Chart Report",
            description: "Detailed analysis of your natal chart with planetary positions and interpretations.",
            priceINR: 499,
            priceUSD: 5.99,
            icon: "fa-scroll"
        },
        {
            id: 2,
            name: "Relationship Compatibility",
            description: "In-depth analysis of compatibility between you and your partner.",
            priceINR: 699,
            priceUSD: 8.39,
            icon: "fa-heart"
        },
        {
            id: 3,
            name: "Career Guidance",
            description: "Personalized career advice based on your planetary positions and dashas.",
            priceINR: 599,
            priceUSD: 7.19,
            icon: "fa-briefcase"
        },
        {
            id: 4,
            name: "Financial Astrology",
            description: "Insights into your financial prospects and favorable periods for investments.",
            priceINR: 799,
            priceUSD: 9.59,
            icon: "fa-rupee-sign"
        },
        {
            id: 5,
            name: "Health & Wellness",
            description: "Analysis of health indicators in your chart and remedies for wellbeing.",
            priceINR: 549,
            priceUSD: 6.59,
            icon: "fa-heartbeat"
        }
    ];

    // DOM Elements
    const productList = document.querySelector('.product-list');
    const selectedProductsList = document.querySelector('.selected-products-list');
    const emptyState = document.querySelector('.empty-state');
    const checkoutSummary = document.querySelector('.checkout-summary');
    const subtotalElement = document.querySelector('.subtotal-amount');
    const totalElement = document.querySelector('.total-amount');
    const cartCountElements = document.querySelectorAll('.cart-count');
    const currencyToggle = document.getElementById('currencyToggle');
    const currencySymbol = document.querySelector('.currency-symbol');
    const cartButton = document.getElementById('cartButton');
    const cartBadge = cartButton.querySelector('.badge');

    // State
    let selectedProducts = [];
    let currentCurrency = 'INR';

    // Initialize the page
    renderProducts();
    setupEventListeners();

    function renderProducts() {
        productList.innerHTML = '';
        
        products.forEach(product => {
            const price = currentCurrency === 'INR' ? product.priceINR : product.priceUSD;
            const symbol = currentCurrency === 'INR' ? '₹' : '$';
            
            const productElement = document.createElement('div');
            productElement.className = 'product-card p-3 rounded-3 mb-3';
            productElement.innerHTML = `
                <div class="d-flex align-items-start">
                    <div class="product-icon bg-danger bg-opacity-10 text-danger rounded-circle d-flex align-items-center justify-content-center me-3" style="width: 50px; height: 50px;">
                        <i class="fas ${product.icon} fa-lg"></i>
                    </div>
                    <div class="flex-grow-1">
                        <div class="d-flex justify-content-between align-items-start">
                            <h5 class="fw-bold mb-1">${product.name}</h5>
                            <span class="badge bg-danger bg-opacity-10 text-danger">${symbol} ${price.toFixed(currentCurrency === 'INR' ? 0 : 2)}</span>
                        </div>
                        <p class="text-muted mb-2">${product.description}</p>
                        <button class="btn btn-sm btn-outline-danger add-to-cart" data-id="${product.id}">Add to Cart</button>
                    </div>
                </div>
            `;
            productList.appendChild(productElement);
        });
    }

    function setupEventListeners() {
        // Add to cart functionality
        productList.addEventListener('click', function(e) {
            if (e.target.classList.contains('add-to-cart')) {
                const productId = parseInt(e.target.getAttribute('data-id'));
                addProductToCart(productId, e.target);
            }
        });

        // Remove item functionality
        selectedProductsList.addEventListener('click', function(e) {
            if (e.target.classList.contains('remove-item') || e.target.closest('.remove-item')) {
                const productId = parseInt(e.target.closest('[data-id]').getAttribute('data-id'));
                removeProductFromCart(productId);
            }
        });

        // Currency toggle
        currencyToggle.addEventListener('click', function() {
            currentCurrency = currentCurrency === 'INR' ? 'USD' : 'INR';
            currencySymbol.textContent = currentCurrency === 'INR' ? '₹' : '$';
            this.innerHTML = `<span class="currency-symbol">${currentCurrency === 'INR' ? '₹' : '$'}</span> ${currentCurrency}`;
            
            // Re-render products with new currency
            renderProducts();
            
            // Update selected products display
            updateSelectedProductsUI();
        });

        // Floating cart button
        cartButton.addEventListener('click', function() {
            document.querySelector('.selected-products').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }

    function addProductToCart(productId, button) {
        const product = products.find(p => p.id === productId);
        const existingIndex = selectedProducts.findIndex(p => p.id === productId);
        
        if (existingIndex === -1) {
            selectedProducts.push({
                id: product.id,
                name: product.name,
                priceINR: product.priceINR,
                priceUSD: product.priceUSD
            });
            
            updateSelectedProductsUI();
            
            // Visual feedback
            button.textContent = 'Added';
            button.classList.remove('btn-outline-danger');
            button.classList.add('btn-danger');
            setTimeout(() => {
                button.textContent = 'Add to Cart';
                button.classList.remove('btn-danger');
                button.classList.add('btn-outline-danger');
            }, 1000);
            
            // Animate cart badge
            animateCartBadge();
        } else {
            alert('This product is already in your cart');
        }
    }

    function removeProductFromCart(productId) {
        selectedProducts = selectedProducts.filter(p => p.id !== productId);
        updateSelectedProductsUI();
    }

    function updateSelectedProductsUI() {
        // Calculate totals
        const subtotalINR = selectedProducts.reduce((sum, product) => sum + product.priceINR, 0);
        const subtotalUSD = selectedProducts.reduce((sum, product) => sum + product.priceUSD, 0);
        
        const subtotal = currentCurrency === 'INR' ? subtotalINR : subtotalUSD;
        const symbol = currentCurrency === 'INR' ? '₹' : '$';
        
        // Update UI
        if (selectedProducts.length > 0) {
            emptyState.style.display = 'none';
            selectedProductsList.style.display = 'block';
            selectedProductsList.innerHTML = '';
            
            selectedProducts.forEach(product => {
                const price = currentCurrency === 'INR' ? product.priceINR : product.priceUSD;
                
                const productElement = document.createElement('div');
                productElement.className = 'selected-product mb-3';
                productElement.setAttribute('data-id', product.id);
                productElement.innerHTML = `
                    <div class="d-flex justify-content-between align-items-center">
                        <div>
                            <h6 class="fw-bold mb-0">${product.name}</h6>
                            <small class="text-muted">${symbol} ${price.toFixed(currentCurrency === 'INR' ? 0 : 2)}</small>
                        </div>
                        <button class="btn btn-sm btn-outline-danger remove-item">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                `;
                selectedProductsList.appendChild(productElement);
            });
            
            // Update summary
            subtotalElement.textContent = `${symbol} ${subtotal.toFixed(currentCurrency === 'INR' ? 0 : 2)}`;
            totalElement.textContent = `${symbol} ${subtotal.toFixed(currentCurrency === 'INR' ? 0 : 2)}`;
            checkoutSummary.style.display = 'block';
            
            // Update cart count
            updateCartCount(selectedProducts.length);
        } else {
            emptyState.style.display = 'block';
            selectedProductsList.style.display = 'none';
            checkoutSummary.style.display = 'none';
            updateCartCount(0);
        }
    }

    function updateCartCount(count) {
        cartCountElements.forEach(el => el.textContent = count);
        cartBadge.textContent = count;
        
        if (count > 0) {
            cartBadge.style.display = 'block';
        } else {
            cartBadge.style.display = 'none';
        }
    }

    function animateCartBadge() {
        cartButton.classList.add('animate__animated', 'animate__bounce');
        setTimeout(() => {
            cartButton.classList.remove('animate__animated', 'animate__bounce');
        }, 1000);
    }

    // Theme toggle functionality
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
            const icon = this.querySelector('i');
            if (document.body.classList.contains('dark-mode')) {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
            } else {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
            }
        });
    }
});