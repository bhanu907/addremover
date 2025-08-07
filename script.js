// Select DOM elements
const authForm = document.getElementById("auth-form");
const authContainer = document.getElementById("auth-container");
const homePage = document.getElementById("home-page");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const nameInput = document.getElementById("name");
const notes = document.getElementById("notes");
const quoteText = document.getElementById("quote-text");
const videoContainer = document.getElementById("videoContainer");

// Load saved email/password/notes
window.addEventListener("DOMContentLoaded", () => {
  const savedEmail = localStorage.getItem("savedEmail");
  const savedPassword = localStorage.getItem("savedPassword");
  const savedNotes = localStorage.getItem("studyNotes");

  if (savedEmail) emailInput.value = savedEmail;
  if (savedPassword) passwordInput.value = savedPassword;
  if (savedNotes) notes.value = savedNotes;
});

// Form submit (login/signup)
authForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const email = emailInput.value;
  const password = passwordInput.value;

  // Save to localStorage (demo only)
  localStorage.setItem("savedEmail", email);
  localStorage.setItem("savedPassword", password);

  authContainer.classList.add("hidden");
  homePage.classList.remove("hidden");
  loadQuote();
});

// Logout
function logout() {
  authContainer.classList.remove("hidden");
  homePage.classList.add("hidden");
}

// Notes auto-save
notes.addEventListener("input", () => {
  localStorage.setItem("studyNotes", notes.value);
});

function clearNotes() {
  if (confirm("Clear all notes?")) {
    notes.value = "";
    localStorage.removeItem("studyNotes");
  }
}

// Quotes
const quotes = [
  "Believe you can and you're halfway there.",
  "You are capable of amazing things.",
  "Success is not for the lazy.",
  "Study hard, no regrets.",
  "Push yourself, because no one else is going to do it for you.",
];

function loadQuote() {
  const random = Math.floor(Math.random() * quotes.length);
  quoteText.textContent = quotes[random];
}

// YouTube logic
function extractVideoId(url) {
  const regex =
    /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/)([^\s&]+)/;
  const match = url.match(regex);
  return match ? match[1] : null;
}

function loadVideo(button) {
  const block = button.parentElement;
  const input = block.querySelector(".videoLink").value;
  const videoId = extractVideoId(input);
  const iframe = block.querySelector("iframe");

  if (videoId) {
    iframe.src = `https://www.youtube.com/embed/${videoId}?enablejsapi=1`;
    iframe.style.display = "block";
  } else {
    alert("Invalid YouTube link");
    iframe.src = "";
    iframe.style.display = "none";
  }
}

function addVideoField() {
  const newBlock = document.createElement("div");
  newBlock.className = "video-block";

  newBlock.innerHTML = `
    <input type="text" placeholder="Paste YouTube link here" size="50" class="videoLink">
    <button onclick="loadVideo(this)">Load Video</button>
    <button onclick="removeVideoField(this)">Remove</button>
    <br>
    <iframe width="560" height="315" allow="autoplay; encrypted-media" allowfullscreen style="display:none;"></iframe>
  `;

  videoContainer.appendChild(newBlock);
}

function removeVideoField(button) {
  const block = button.parentElement;
  videoContainer.removeChild(block);
}
