const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const form = document.querySelector(".signup");
const message = document.querySelector(".form-message");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = document.querySelector("#email");
  message.textContent = `You're on the list — ${email.value}`;
  form.reset();
});

const installButton = document.querySelector(".install-button");
let installPrompt;

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
  installButton.hidden = false;
});

installButton.addEventListener("click", async () => {
  if (!installPrompt) return;

  await installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  installButton.hidden = true;
});

window.addEventListener("appinstalled", () => {
  installButton.hidden = true;
  installPrompt = null;
});

const searchForm = document.querySelector(".search-form");
const searchInput = document.querySelector("#site-search-input");
const searchResults = document.querySelector("#search-results");
const searchableItems = [
  { title: "Pandemonium V2 decks", target: "pandemonium", terms: "pandemonium v2 deck decks parts" },
  { title: "Atlas wheels", target: "parts", terms: "atlas wheel wheels parts" },
  { title: "Completes", target: "completes", terms: "complete completes scooter scooters" },
  { title: "Indoor scooters", target: "indoor", terms: "indoor scooter scooters trampoline tricks" },
  { title: "Allen key", target: "allen-key", terms: "allen key tool gear" },
  { title: "Killer Pads", target: "killer-pads", terms: "killer pads protective knee pads gear" }
];

function showSearchResults(query) {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  searchResults.replaceChildren();

  if (terms.length === 0) {
    searchResults.hidden = true;
    return [];
  }

  const matches = searchableItems.filter((item) => {
    const searchableText = `${item.title} ${item.terms}`.toLowerCase();
    return terms.every((term) => searchableText.includes(term));
  });

  if (matches.length === 0) {
    const message = document.createElement("p");
    message.textContent = "No matching scooter items found.";
    searchResults.append(message);
  } else {
    matches.forEach((item) => {
      const link = document.createElement("a");
      link.href = `#${item.target}`;
      link.textContent = item.title;
      searchResults.append(link);
    });
  }

  searchResults.hidden = false;
  return matches;
}

searchInput.addEventListener("input", () => showSearchResults(searchInput.value));
searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const matches = showSearchResults(searchInput.value);
  if (matches.length === 1) {
    window.location.hash = matches[0].target;
    searchResults.hidden = true;
  }
});
searchResults.addEventListener("click", (event) => {
  if (event.target.closest("a")) searchResults.hidden = true;
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js", { scope: "./" })
      .catch((error) => console.error("HS Scoots offline support could not start:", error));
  });
}
