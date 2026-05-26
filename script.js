function showMessage(event) {
  event.preventDefault();

  document.getElementById("msg").innerHTML =
    "Thank you! Your message has been submitted successfully.";

  event.target.reset();
}

window.addEventListener("scroll", function () {
  let navbar = document.querySelector(".custom-navbar");

  if (window.scrollY > 50) {
    navbar.style.background = "#020617";
  } else {
    navbar.style.background = "#111827";
  }
});