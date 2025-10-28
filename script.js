// Získanie všetkých tlačidiel Add to Cart
const buttons = document.querySelectorAll('.add-to-cart');

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        const name = btn.dataset.name;
        const price = btn.dataset.price;
        const image = btn.dataset.image;
        const size = document.getElementById('size').value;

        // Získanie existujúceho košíka z localStorage
        let cart = JSON.parse(localStorage.getItem('cart')) || [];

        // Pridanie produktu
        cart.push({ name, price, image, size });

        // Uloženie späť do localStorage
        localStorage.setItem('cart', JSON.stringify(cart));

        alert(`${name} (${size}) bola pridaná do košíka!`);
    });
});
