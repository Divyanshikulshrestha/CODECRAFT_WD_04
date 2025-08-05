document.getElementById("theme-toggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

function openModal(id) {
  document.getElementById(id).style.display = "flex";
}

function closeModal(id) {
  document.getElementById(id).style.display = "none";
}
