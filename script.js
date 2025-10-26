
  function showProductImage(src) {
    const image = document.getElementById("productImage");
    image.src = src;
    image.style.display = "block";
  }

  document.querySelector('a[href="#bodycare"]').addEventListener('click', function (e) {
    e.preventDefault();
    showProductImage('images/bodycare.jpg'); 
  });

  document.querySelector('a[href="haircare.html"]').addEventListener('click', function (e) {
    e.preventDefault();
    showProductImage('images/haircare.jpg'); 
  });




// body


  document.addEventListener('DOMContentLoaded', function () {
    const buttons = document.querySelectorAll('.btn-outline-primary');
    buttons.forEach(button => {
      button.addEventListener('click', function (e) {
        e.preventDefault(); // prevent navigation
        alert('This product has been added to cart (demo)');
      });
    });
  });

// best seller

  document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".product-card");

    cards.forEach((card) => {
      const buttons = card.querySelectorAll(".hover-icons button");

      buttons[0].addEventListener("click", () => {
        const name = card.querySelector(".product-name").textContent;
        const price = card.querySelector(".current").textContent;
        alert(`🛒 Added "${name}" to cart at ${price}`);
        // You can replace this with actual add-to-cart logic
      });

      buttons[1].addEventListener("click", () => {
        const name = card.querySelector(".product-name").textContent;
        alert(`⭐ Saved "${name}" to favorites`);
        // You can save to localStorage or a backend
      });

      buttons[2].addEventListener("click", () => {
        const name = card.querySelector(".product-name").textContent;
        alert(`🔄 Comparing "${name}" with similar products`);
        // This could open a modal or redirect
      });
    });
  });
  // face
  
  // Example: You could add animation logic here if you want fade-ins, etc.
  document.addEventListener("DOMContentLoaded", () => {
    console.log("Face product section loaded.");
  });




