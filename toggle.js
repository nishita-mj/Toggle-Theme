const toggle = document.getElementById("toggle");

let theme = localStorage.getItem("theme");

if (theme === "dark") {
    document.body.classList.add("dark");
    toggle.classList.add("active");
}

toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    toggle.classList.toggle("active");

    let current = document.body.classList.contains("dark") ? "dark" : "light";
    localStorage.setItem("theme", current);
});