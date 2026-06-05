document.getElementById('logo').addEventListener('click', function () {
    window.location.href = 'index.html';
});

document.querySelectorAll(".box button").forEach(button => {

    button.addEventListener("click", () => {

        const box = button.closest(".box");

        const product = {
            name: box.querySelector("h3").textContent,
            price: Number(
                box.querySelector("p")
                    .textContent
                    .replace(/\D/g, "")
            )
        };

        let cart =
            JSON.parse(localStorage.getItem("cart")) || [];

        cart.push(product);

        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );

        alert(product.name + " lades till i kundkorgen!");
    });

});