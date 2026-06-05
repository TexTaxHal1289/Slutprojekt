const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

let cart =
    JSON.parse(localStorage.getItem("cart")) || [];

function renderCart() {

    cartItems.innerHTML = "";
//  visar poäng vid kundkorgen
    let total = 0;

    const userPoints =
        Number(localStorage.getItem("pepsi_points")) || 0;

    const pointsDiv =
        document.createElement("div");
//  stil på poängvisningen i kundkorgen
    pointsDiv.style.marginBottom = "20px";
    pointsDiv.style.fontSize = "1.2rem";
    pointsDiv.style.fontWeight = "bold";
    pointsDiv.innerHTML =
        `⭐ Dina poäng: ${userPoints}`;

    cartItems.appendChild(pointsDiv);

    if (cart.length === 0) {

        cartItems.innerHTML +=
            "<p>Din kundkorg är tom.</p>";

        cartTotal.textContent =
            "Total: 0 Points";

        return;
    }
// visar varje produkt i kundkorgen, priset och en knapp för att ta bort den från kundkorgen
    cart.forEach((item, index) => {

        total += item.price;

        const div =
            document.createElement("div");

        div.classList.add("cart-item");

        div.innerHTML = `
            <span>${item.name}</span>
            <span>${item.price} Points</span>
            <button class="remove-btn" data-index="${index}">
                ❌
            </button>
        `;

        cartItems.appendChild(div);
    });

    cartTotal.textContent =
        `Total: ${total} Points`;

    document
        .querySelectorAll(".remove-btn")
        .forEach(btn => {

            btn.addEventListener("click", () => {

                const index =
                    Number(btn.dataset.index);

                cart.splice(index, 1);

                localStorage.setItem(
                    "cart",
                    JSON.stringify(cart)
                );

                renderCart();
            });

        });

    return total;
}

renderCart();

document
    .getElementById("checkout-btn")
    .addEventListener("click", () => {

        let total = cart.reduce(
            (sum, item) => sum + item.price,
            0
        );

        let points =
            Number(localStorage.getItem("pepsi_points")) || 0;

        if (cart.length === 0) {

            alert("Din kundkorg är tom!");

            return;
        }

        if (total > points) {

            alert(
                `Du har inte tillräckligt med poäng!\n\n` +
                `Dina poäng: ${points}\n` +
                `Kostnad: ${total}`
            );

            return;
        }

        points -= total;

        localStorage.setItem(
            "pepsi_points",
            points
        );

        localStorage.removeItem("cart");

        alert(
            `Köp genomfört! 🎉\n\n` +
            `Använda poäng: ${total}\n` +
            `Kvarvarande poäng: ${points}`
        );

        cart = [];

        renderCart();
    });

const homeBtn =
    document.getElementById("logo");

if (homeBtn) {

    homeBtn.addEventListener("click", () => {

        window.location.href =
            "index.html";

    });

}