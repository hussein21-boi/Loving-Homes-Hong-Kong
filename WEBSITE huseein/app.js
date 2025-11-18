// Scroll to Packages section
function learnMore() {
    const packagesSection = document.querySelector('.packages-section');
    if (packagesSection) {
        packagesSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Cart functionality
let cart = [];

// Elements
const purchaseButtons = document.querySelectorAll('.Book-Now');
const cartIcon = document.getElementById('cart-icon');
const cartCount = document.getElementById('cart-count');
const cartModal = document.getElementById('cart-modal');
const cartItemsList = document.getElementById('cart-items');
const closeBtn = document.querySelector('.close-btn');
const checkoutBtn = document.getElementById('checkout-btn');

// Add items to cart and redirect to checkout
purchaseButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const card = btn.parentElement;
        const packageName = card.querySelector('h2, h3').textContent;
        const packagePrice = card.querySelector('p').textContent.replace('Price: ', '');
        const packageDescription = card.querySelector('ul') ? 
            Array.from(card.querySelectorAll('ul li')).map(li => li.textContent).join(', ') : card.querySelector('p').textContent;

        // Save selected package in cart
        cart.push({ name: packageName, price: packagePrice, description: packageDescription });
        localStorage.setItem('cart', JSON.stringify(cart));

        // Redirect to checkout page
        window.location.href = 'checkout.html';
    });
});


// Open cart modal
cartIcon.addEventListener('click', (e) => {
    e.preventDefault();
    updateCartModal();
    cartModal.style.display = 'block';
});

// Close modal
closeBtn.addEventListener('click', () => {
    cartModal.style.display = 'none';
});

// Close modal when clicking outside content
window.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartModal.style.display = 'none';
    }
});

// Update cart modal content
function updateCartModal() {
    cartItemsList.innerHTML = '';
    if(cart.length === 0) {
        const li = document.createElement('li');
        li.textContent = 'Nothing in cart';
        cartItemsList.appendChild(li);
    } else {
        cart.forEach((item, index) => {
            const li = document.createElement('li');
            li.textContent = `${item.name} - ${item.price}`;
            
            // Remove button
            const removeBtn = document.createElement('button');
            removeBtn.textContent = 'Remove';
            removeBtn.style.marginLeft = '10px';
            removeBtn.style.padding = '2px 6px';
            removeBtn.style.fontSize = '0.8em';
            removeBtn.addEventListener('click', () => {
                cart.splice(index, 1);
                cartCount.textContent = cart.length;
                updateCartModal();
            });

            li.appendChild(removeBtn);
            cartItemsList.appendChild(li);
        });
    }
}

// Checkout button
checkoutBtn.addEventListener('click', () => {
    if(cart.length === 0){
        alert('Your cart is empty!');
    } else {
        // Save cart in localStorage and go to checkout page
        localStorage.setItem('cart', JSON.stringify(cart));
        window.location.href = 'checkout.html';
    }
});
// Checkout functionality
const checkoutItemsList = document.getElementById('checkout-items');
const payBtn = document.getElementById('pay-btn');

function updateCheckout() {
    if(!checkoutItemsList) return;
    checkoutItemsList.innerHTML = '';
    if(cart.length === 0){
        const li = document.createElement('li');
        li.textContent = 'No items in cart';
        checkoutItemsList.appendChild(li);
    } else {
        cart.forEach(item => {
            const li = document.createElement('li');
            li.textContent = `${item.name} - ${item.price}`;
            checkoutItemsList.appendChild(li);
        });
    }
}

// Update checkout whenever page loads
updateCheckout();

if(payBtn){
    payBtn.addEventListener('click', () => {
        const selectedPayment = document.querySelector('input[name="payment"]:checked');
        if(!selectedPayment){
            alert('Please select a payment method!');
            return;
        }
        alert(`Payment with ${selectedPayment.value} successful!`);
        cart = [];
        if(cartCount) cartCount.textContent = 0;
        updateCartModal();
        updateCheckout();
    });
}
