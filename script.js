const btn = document.getElementById("dark-btn");
btn.addEventListener("click", function () {
  document.body.classList.toggle("dark");
  btn.textContent = document.body.classList.contains("dark")
    ? "وضع نهاري"
    : "وضع ليلي";
});
