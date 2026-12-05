// Shared script, loaded on every page.

// Menu button: show and hide the nav on small screens.
const menuButton = document.querySelector("#menu");
const siteNav = document.querySelector("#site-nav");

function toggleMenu() {
    const isOpen = siteNav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.textContent = isOpen ? `Close` : `Menu`;
}

menuButton.addEventListener("click", toggleMenu);

// Footer dates.
document.querySelector("#currentyear").textContent = `${new Date().getFullYear()}`;
document.querySelector("#lastModified").textContent = `Last Modification: ${document.lastModified}`;