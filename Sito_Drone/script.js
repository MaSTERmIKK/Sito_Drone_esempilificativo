// Valori base del carrello
let cartCount = 0;
let cartTotal = 0;

// Selettori elementi del DOM
const cartCountSpan = document.getElementById("cart-count");
const cartTotalSpan = document.getElementById("cart-total");
const addToCartButtons = document.querySelectorAll(".btn-add-cart");
const ctaButton = document.getElementById("cta-btn");

// Funzione per aggiornare la UI del carrello
function updateCartUI() {
    cartCountSpan.textContent = cartCount;
    // toFixed(2) per avere sempre due decimali
    cartTotalSpan.textContent = `€ ${cartTotal.toFixed(2)}`;
}

// Aggiunge listener a tutti i pulsanti "Aggiungi al carrello"
addToCartButtons.forEach(button => {
    button.addEventListener("click", () => {
        // Recupero nome e prezzo dal data-attribute
        const productName = button.getAttribute("data-name");
        const productPrice = parseFloat(button.getAttribute("data-price"));

        // Aggiorno i valori del carrello
        cartCount += 1;
        cartTotal += productPrice;

        // Aggiorno la grafica
        updateCartUI();

        // Messaggio semplice (per ora una alert, poi si può migliorare)
        alert(`Hai aggiunto "${productName}" al carrello.`);
    });
});

// Il pulsante nella hero fa uno scroll verso la sezione prodotti
ctaButton.addEventListener("click", () => {
    const productsSection = document.getElementById("prodotti");
    productsSection.scrollIntoView({ behavior: "smooth" });
});
