// Get cart from localStorage
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Elements
const checkoutItemsList = document.getElementById('checkout-items');
const payBtn = document.getElementById('pay-btn');
const userEmail = document.getElementById('user-email');
const userPhone = document.getElementById('user-phone');

// Display selected packages
function displayCheckoutItems() {
    checkoutItemsList.innerHTML = '';
    if(cart.length === 0) {
        const li = document.createElement('li');
        li.textContent = 'No packages selected.';
        checkoutItemsList.appendChild(li);
    } else {
        cart.forEach(item => {
            const li = document.createElement('li');
            li.innerHTML = `<strong>${item.name}</strong> - ${item.price}<br>${item.description || ''}`;
            checkoutItemsList.appendChild(li);
        });
    }
}

// Initialize
displayCheckoutItems();

// Handle booking confirmation
payBtn.addEventListener('click', () => {
    if(cart.length === 0) {
        alert('No packages selected!');
        return;
    }

    if(!userEmail.value || !userPhone.value){
        alert('Please enter your email and phone number.');
        return;
    }

    alert(`Booking confirmed for:\n\n${cart.map(i => i.name + ' - ' + i.price).join('\n')}\n\nContact:\nEmail: ${userEmail.value}\nPhone: ${userPhone.value}`);

    // Clear cart after booking
    localStorage.removeItem('cart');
    cart = [];
    displayCheckoutItems();

    // Optionally redirect to home
    window.location.href = 'index.html';
});
