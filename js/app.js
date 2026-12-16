// =========================================================
// RTube - Day 4: first JavaScript
// Linked from every page: <script src="js/app.js"></script>
// =========================================================

// ---------- 1. Data types (open the Console to see them) ----------
let siteName = "RTube";            // string
let totalVideos = 6;               // number
let isLoggedIn = false;            // boolean
let currentUser;                   // undefined (declared, no value yet)
let featuredVideo = null;          // null (empty on purpose)
let tags = ["html", "css", "js"];  // array (an object)
let channel = { name: "CodeCampus", subscribers: 250000 };  // object

console.log("Welcome to " + siteName);
console.log(typeof siteName, typeof totalVideos, typeof isLoggedIn,
            typeof currentUser, typeof featuredVideo, typeof tags, typeof channel);

// ---------- 2. Dark mode (every page) ----------
function toggleTheme() {
  document.body.classList.toggle("dark");
  let btn = document.getElementById("themeBtn");
  if (document.body.classList.contains("dark")) {
    btn.innerHTML = "&#9728;&#65039; Light";
  } else {
    btn.innerHTML = "&#127769; Dark";
  }
}

// ---------- 3. Personalise the home page (prompt) ----------
function personalise() {
  let name = prompt("What is your name?");
  if (name === null || name.trim() === "") {
    return;                                    // user pressed Cancel or typed nothing
  }
  let branch = prompt("Your branch? (CSE, ECE, EEE, MECH, CIVIL)", "CSE");
  document.getElementById("greeting").innerText =
    "Hi " + name + "! Videos picked for " + branch + " students";
}

// ---------- 4. Like button (watch page) ----------
let likes = 9800;          // number
let liked = false;         // boolean

function likeVideo() {
  if (liked === false) {
    likes = likes + 1;
    liked = true;
  } else {
    likes = likes - 1;
    liked = false;
  }
  document.getElementById("likeCount").innerText = likes;
  document.getElementById("likeBtn").classList.toggle("active");
}

// ---------- 5. Share (alert) ----------
function shareVideo() {
  alert("Link copied: https://rtube.example/watch?v=html-basics\n(Real copying comes on Day 6)");
}

// ---------- 6. Subscribe / unsubscribe (confirm) ----------
let subscribed = false;

function toggleSubscribe() {
  let btn = document.getElementById("subscribeBtn");
  if (subscribed === false) {
    subscribed = true;
    btn.innerText = "Subscribed ✓";
    
    btn.classList.add("subscribed");
  } else {
    let sure = confirm("Unsubscribe from CodeCampus?");
    if (sure) {
      subscribed = false;
      btn.innerText = "Subscribe";
      btn.classList.remove("subscribed");
    }
  }
}
