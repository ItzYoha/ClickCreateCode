// --- 1. Data Model: Gift Items ---
const GIFT_DATA = [
    { id: 1, name: "Chocolate Carnival Hamper", category: "Kids", price: 799, img: "Images/ChocolateHamper.jpg" },
    { id: 2, name: "DIY Clay Diya Painting Kit", category: "Kids", price: 499, img: "Images/DIY-Clay.jpg" },
    { id: 3, name: "Board Game/Puzzles", category: "Kids", price: 950, img: "Images/boardgame.jpg" },
    { id: 4, name: "Decorative Brass Lakshmi-Ganesha Idol", category: "Family", price: 1200, img: "Images/Lakshmi-Ganesha.jpg" },
    { id: 5, name: "Scented Candle & Diffuser Set", category: "Family", price: 899, img: "Images/scentedcandle.jpg" },
    { id: 6, name: "Dry Fruits & Nuts Gift Box", category: "Family", price: 1500, img: "Images/dryfruit.jpg" },
    { id: 7, name: "Premium Dinnerware/Serving Set", category: "Family", price: 2200, img: "Images/dinnerware.jpg" },
    { id: 8, name: "Personalized Coffee Mug Set", category: "Friends", price: 650, img: "Images/coffeemug.jpg" },
    { id: 9, name: "Artisanal Tea/Coffee & Cookies Hamper", category: "Friends", price: 1100, img: "Images/teacookie.jpg" },
    { id: 10, name: "Set of Traditional Hand-Painted Tealight Holders", category: "Friends", price: 550, img: "Images/tealightholder.jpg" },
];


// --- 2. Local Storage Functions for Wishlist ---
const WISHLIST_KEY = 'diwaliWishlist';

const getWishlist = () => {
    const list = localStorage.getItem(WISHLIST_KEY);
    return list ? JSON.parse(list) : [];
};

const saveWishlist = (list) => {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));
    updateWishlistCount();
};

const updateWishlistCount = () => {
    const count = getWishlist().length;
    const badge = document.getElementById('wishlist-count');
    if (badge) {
        badge.textContent = count;
    }
};

// --- 3. Index Page Functions ---

// Function to calculate days left to Diwali 
const calculateDiwaliCountdown = () => {
    // Note: Assuming a fixed future date for a consistent sketch representation
    // Let's use October 21st of next year for a realistic countdown.
    const now = new Date();
    const currentYear = now.getFullYear();
    
    // Set Diwali to a fixed date
    let diwaliDate = new Date(`October 21, ${currentYear + 1} 00:00:00`);
    
    // Fallback logic to ensure it's in the future
    if (diwaliDate < now) {
        diwaliDate = new Date(`October 21, ${currentYear + 2} 00:00:00`);
    }

    const timeDiff = diwaliDate.getTime() - now.getTime();
    const daysLeft = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
    
    const countdownEl = document.getElementById('countdown');
    if (countdownEl) {
        countdownEl.textContent = daysLeft > 0 ? daysLeft : 'TODAY!';
    }
};


// Function to render gift cards based on filters
const renderGifts = (gifts) => {
    const listContainer = document.getElementById('gift-list');
    if (!listContainer) return;
    listContainer.innerHTML = ''; // Clear previous results

    if (gifts.length === 0) {
        listContainer.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 20px;">No gifts found matching the criteria. Try a different filter! 🔍</p>';
        return;
    }

    // Inside the renderGifts function:
    gifts.forEach(gift => {
        const card = document.createElement('div');
        card.className = 'gift-card';
        card.innerHTML = `
            <div class="gift-image">
                <img src="${gift.img}" alt="${gift.name}" class="product-image">  
            </div>
            <div class="gift-details">
                <p class="gift-name">${gift.name}</p>
                <p class="gift-cost">₹ ${gift.price.toLocaleString()}</p>
                <button class="add-button" onclick="addToWishlist(${gift.id})">Add</button>
            </div>
        `;
        listContainer.appendChild(card);
    });
};

// Function to apply category and budget filters
const filterGifts = () => {
    const category = document.getElementById('category-filter').value;
    const budget = document.getElementById('budget-filter').value;

    const filtered = GIFT_DATA.filter(gift => {
        // Category Filter
        const categoryMatch = category === 'all' || gift.category === category;

        // Budget Filter
        let budgetMatch = true;
        switch (budget) {
            case 'under500':
                budgetMatch = gift.price <= 500;
                break;
            case '500to1000':
                budgetMatch = gift.price > 500 && gift.price <= 1000;
                break;
            case 'over1000':
                budgetMatch = gift.price > 1000;
                break;
            case 'all':
            default:
                budgetMatch = true;
                break;
        }

        return categoryMatch && budgetMatch;
    });

    renderGifts(filtered);
};

// Function to add item to wishlist
const addToWishlist = (giftId) => {
    const list = getWishlist();
    const existingItem = list.find(item => item.id === giftId);

    if (existingItem) {
        alert(`"${existingItem.name}" is already in your wishlist!`);
    } else {
        const gift = GIFT_DATA.find(g => g.id === giftId);
        list.push({
            id: gift.id,
            name: gift.name,
            price: gift.price,
            qty: 1
        });
        saveWishlist(list);
        alert(`"${gift.name}" added to wishlist successfully!`);
    }
};


// --- 4. Wishlist Page Functions ---

// Function to render the wishlist table
const renderWishlist = () => {
    const wishlistBody = document.getElementById('wishlist-body');
    const grandTotalEl = document.getElementById('grand-total');
    const proceedButton = document.querySelector('.proceed-button');
    if (!wishlistBody || !grandTotalEl || !proceedButton) return;

    const list = getWishlist();
    wishlistBody.innerHTML = '';
    let grandTotal = 0;

    if (list.length === 0) {
        wishlistBody.innerHTML = '<tr><td colspan="4" style="text-align: center; padding: 20px;">Your wishlist is empty! Go add some gifts.</td></tr>';
        proceedButton.disabled = true;
        grandTotalEl.textContent = `₹ 0`;
        return;
    }

    list.forEach((item, index) => {
        const total = item.price * item.qty;
        grandTotal += total;

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${item.name}</td>
            <td>
                <div class="qty-controls">
                    <button onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span class="qty-display">${item.qty}</span>
                    <button onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            </td>
            <td>₹ ${total.toLocaleString()}</td>
        `;
        wishlistBody.appendChild(row);
    });

    grandTotalEl.textContent = `₹ ${grandTotal.toLocaleString()}`;
    proceedButton.disabled = false;
};

// Function to update item quantity in wishlist
const updateQuantity = (giftId, change) => {
    const list = getWishlist();
    const index = list.findIndex(item => item.id === giftId);

    if (index !== -1) {
        list[index].qty += change;

        // If quantity drops to 0 or less, remove the item
        if (list[index].qty <= 0) {
            list.splice(index, 1);
        }

        saveWishlist(list);
        renderWishlist(); 
    }
};

// Function to clear the entire wishlist
const clearWishlist = () => {
    if (confirm("Are you sure you want to clear your entire wishlist?")) {
        localStorage.removeItem(WISHLIST_KEY);
        alert("Wishlist cleared successfully!");
        renderWishlist();
        updateWishlistCount();
    }
};

// Function to proceed to the Thank You page
const proceedToPurchase = () => {
    // Reset the wishlist 
    localStorage.removeItem(WISHLIST_KEY);
    window.location.href = 'thankyou.html';
};


// --- 5. Initialisation and Page Loading ---
document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.add('fade-in');

    const currentPage = document.body.id;

    if (currentPage === 'index-page') {
        calculateDiwaliCountdown();
        renderGifts(GIFT_DATA); 
        updateWishlistCount();
        
        // Ensure filters are applied if they change
        document.getElementById('category-filter').addEventListener('change', filterGifts);
        document.getElementById('budget-filter').addEventListener('change', filterGifts);

    } else if (currentPage === 'wishlist-page') {
        renderWishlist();
        updateWishlistCount(); 
    }
});