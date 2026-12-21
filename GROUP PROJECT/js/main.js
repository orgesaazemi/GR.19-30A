
const products = [
    {
        id: 1,
        name: "Golden Elegance",
        price: 75,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=700"
    },
    {
        id: 2,
        name: "Rose Essence",
        price: 65,
        image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=700"
    },
    {
        id: 3,
        name: "Royal Oud",
        price: 90,
        image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=700"
    },
    {
        id: 4,
        name: "Vanilla Dream",
        price: 55,
        image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=700"
    },
    {
        id: 5,
        name: "Mystic Bloom",
        price: 80,
        image: "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=700"
    },
    {
        id: 6,
        name: "Pure Luxury",
        price: 70,
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=700"
    }
];

// GET CART

function getCart() {
    try {
        return JSON.parse(localStorage.getItem("luxeCart")) || [];
    } catch {
        return [];
    }
}

// SAVE CART

function saveCart(cart) {
    localStorage.setItem("luxeCart", JSON.stringify(cart));
    updateCartCount();
}

// UPDATE CART COUNT

function updateCartCount() {
    const cart = getCart();

    const total = cart.reduce((sum, item) => {
        return sum + item.quantity;
    }, 0);

    document.querySelectorAll(".cart-count").forEach(element => {
        element.textContent = total;
    });
}

// ADD PRODUCT

document.querySelectorAll(".add-cart").forEach(button => {

    button.addEventListener("click", () => {

        const id = Number(button.dataset.id);

        const cart = getCart();

        const existing = cart.find(item => item.id === id);

        if (existing) {
            existing.quantity++;
        } else {
            cart.push({
                id: id,
                quantity: 1
            });
        }

        saveCart(cart);

        const originalText = button.textContent;

        button.textContent = "✓ Added to Cart";

        setTimeout(() => {
            button.textContent = originalText;
        }, 1200);
    });
});

// DISPLAY CART

function displayCart() {

    const container = document.getElementById("cart-items");

    const totalElement = document.getElementById("cart-total");

    if (!container || !totalElement) return;

    const cart = getCart();

    container.innerHTML = "";

    if (cart.length === 0) {

        container.innerHTML = `
            <h2>Your cart is empty.</h2>
            <p>Discover our beautiful perfume collection!</p>
            <a href="products.html" class="btn">SHOP NOW</a>
        `;

        totalElement.textContent = "€0.00";

        return;
    }

    let total = 0;

    cart.forEach(item => {

        const product = products.find(p => p.id === item.id);

        if (!product) return;

        const subtotal = product.price * item.quantity;

        total += subtotal;

        const row = document.createElement("div");

        row.className = "cart-row";

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;

        const name = document.createElement("h3");
        name.textContent = product.name;

        const quantity = document.createElement("span");
        quantity.textContent = `Qty: ${item.quantity}`;

        const price = document.createElement("p");
        price.textContent = `€${subtotal.toFixed(2)}`;

        const remove = document.createElement("button");
        remove.textContent = "Remove";

        remove.addEventListener("click", () => {
            removeProduct(item.id);
        });

        row.append(image, name, quantity, price, remove);

        container.appendChild(row);
    });

    totalElement.textContent = `€${total.toFixed(2)}`;
}

// REMOVE PRODUCT

function removeProduct(id) {

    let cart = getCart();

    cart = cart.filter(item => item.id !== id);

    saveCart(cart);

    displayCart();
}

// CHECKOUT DEMO

const checkoutButton = document.getElementById("checkout-btn");

if (checkoutButton) {

    checkoutButton.addEventListener("click", () => {

        const cart = getCart();

        const message = document.getElementById("checkout-message");

        if (cart.length === 0) {
            message.textContent = "Your cart is empty!";
            return;
        }

        message.textContent =
            "Thank you! Your cart is ready. Online payment and order processing are not configured yet.";
    });
}

// CONTACT FORM DEMO

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();

        document.getElementById("form-message").textContent =
            "Thank you! Your message has been entered.";

        contactForm.reset();
    });
}

// INITIALIZE

updateCartCount();
displayCart();
