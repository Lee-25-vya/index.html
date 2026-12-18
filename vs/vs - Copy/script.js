// Feature 1: menu toggle (small screens)
const menu = document.getElementById("menu");
if (menu) {
  menu.addEventListener("click", function () {
    const open = document.getElementById("nav").classList.toggle("open");
    menu.setAttribute("aria-expanded", open);
  });
}

// Clickable buttons: Get Started, Previous and Next go to another page
document.querySelectorAll("[data-go]").forEach(function (btn) {
  btn.addEventListener("click", function () {
    window.location.href = btn.dataset.go;
  });
});

// Clickable boxes: show more details
document.querySelectorAll(".tile").forEach(function (tile) {
  tile.addEventListener("click", function () {
    document.querySelectorAll(".tile").forEach(function (t) { t.classList.remove("active"); });
    tile.classList.add("active");
    document.getElementById("info").textContent = tile.dataset.info;
  });
});

// Feature 2: form validation
const form = document.getElementById("join");
if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = form.elements["name"].value.trim();
    const email = form.elements["email"];
    const team = form.elements["team"].value;
    let text;
    if (!name) text = "Enter your full name.";
    else if (!email.value || !email.checkValidity()) text = "Enter a valid email address.";
    else if (!team) text = "Choose a team.";
    else text = "Thanks, " + name + ". Tell a club leader you want the " + team + " team.";
    document.getElementById("message").textContent = text;
  });
}
