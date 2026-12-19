const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const expanded = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(expanded));
  });
}

const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");

if (filterButtons.length > 0 && productCards.length > 0) {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const selectedCategory = button.dataset.filter;

      productCards.forEach((card) => {
        const cardCategory = card.dataset.category;
        const shouldShow = selectedCategory === "all" || cardCategory === selectedCategory;
        card.style.display = shouldShow ? "block" : "none";
      });
    });
  });
}

const orderForm = document.getElementById("orderForm");
const formFeedback = document.getElementById("formFeedback");

if (orderForm && formFeedback) {
  orderForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const email = document.getElementById("customerEmail").value.trim();
    const model = document.getElementById("shadeModel").value;
    const message = document.getElementById("orderMessage").value.trim();

    if (!name || !email || !model || !message) {
      formFeedback.textContent = "Please complete all fields before submitting.";
      formFeedback.className = "form-feedback error";
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      formFeedback.textContent = "Please enter a valid email address.";
      formFeedback.className = "form-feedback error";
      return;
    }

    formFeedback.textContent = `Thank you, ${name}. Your inquiry for ${model} has been recorded.`;
    formFeedback.className = "form-feedback success";
    orderForm.reset();
  });
}
