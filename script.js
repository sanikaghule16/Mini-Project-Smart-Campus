
// Welcome Message
window.addEventListener("load", function () {
    console.log("Welcome to Smart Campus!");
});

// Smooth Navigation
document.querySelectorAll(".nav-links a").forEach(function(link) {
    link.addEventListener("click", function() {
        console.log("Navigation clicked:", link.textContent);
    });
});

// Explore Button
const exploreBtn = document.querySelector(".hero-btn");

exploreBtn.addEventListener("click", function() {
    alert("Welcome to Smart Campus! Explore our College Portal.");
});

// Current Year in Footer
const footer = document.querySelector("footer p");

footer.innerHTML = "© " + new Date().getFullYear() +
    " Smart Campus | Digital College Portal. All Rights Reserved.";


const noticeList = document.getElementById("noticeList");

// Load Saved Notices
let savedNotices = JSON.parse(localStorage.getItem("campusNotices")) || [];

function displayNotices() {

    noticeList.innerHTML = "";

    savedNotices.forEach(function(notice, index) {

        const card = document.createElement("div");
        card.className = "card";

        const heading = document.createElement("h3");
        heading.textContent = "📢 " + notice.title;

        const paragraph = document.createElement("p");
        paragraph.textContent = notice.description;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete Notice";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", function() {
            if (confirm("Are you sure you want to delete this notice?")) {
                savedNotices.splice(index, 1);
                saveNotices();
            }
        });

        card.appendChild(heading);
        card.appendChild(paragraph);
        card.appendChild(deleteBtn);

        noticeList.appendChild(card);
    });
}

// Save Notices
function saveNotices() {
    localStorage.setItem("campusNotices", JSON.stringify(savedNotices));
    displayNotices();
}

// Add Notice
function addNotice() {

    const title = document.getElementById("noticeTitle").value.trim();
    const description = document.getElementById("noticeDescription").value.trim();

    if (!title || !description) {
        alert("Please enter both fields!");
        return;
    }

    savedNotices.unshift({
        title: title,
        description: description
    });

    saveNotices();

    document.getElementById("noticeTitle").value = "";
    document.getElementById("noticeDescription").value = "";

    alert("Notice Added Successfully!");
}

// Search Notices
document.getElementById("searchNotice").addEventListener("input", function() {

    const value = this.value.toLowerCase();

    document.querySelectorAll("#noticeList .card").forEach(function(card) {
        card.style.display = card.textContent.toLowerCase().includes(value)
            ? "block" : "none";
    });
});

// Display saved notices
displayNotices();

// Events Management

let savedEvents = JSON.parse(localStorage.getItem("campusEvents")) || [];

function displayEvents() {

    const eventList = document.getElementById("eventList");

    eventList.innerHTML = "";

    savedEvents.forEach(function(event, index) {

        const card = document.createElement("div");
        card.className = "card";

        const heading = document.createElement("h3");
        heading.textContent = "🎉 " + event.title;

        const date = document.createElement("p");
        date.textContent = "📅 Date: " + event.date;

        const description = document.createElement("p");
        description.textContent = event.description;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete Event";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", function() {

            if (confirm("Delete this event?")) {
                savedEvents.splice(index, 1);
                saveEvents();
            }

        });

        card.appendChild(heading);
        card.appendChild(date);
        card.appendChild(description);
        card.appendChild(deleteBtn);

        eventList.appendChild(card);

    });
}

function saveEvents() {

    localStorage.setItem("campusEvents", JSON.stringify(savedEvents));

    displayEvents();
}

function addEvent() {

    const title = document.getElementById("eventTitle").value.trim();
    const date = document.getElementById("eventDate").value;
    const description = document.getElementById("eventDescription").value.trim();

    if (!title || !date || !description) {
        alert("Please fill all event details!");
        return;
    }

    savedEvents.unshift({
        title: title,
        date: date,
        description: description
    });

    saveEvents();

    document.getElementById("eventTitle").value = "";
    document.getElementById("eventDate").value = "";
    document.getElementById("eventDescription").value = "";

    alert("Event Added Successfully!");
}

displayEvents();

// Dark Mode Toggle

function toggleTheme() {
    document.body.classList.toggle("dark-mode");

    const button = document.getElementById("themeToggle");

    if (document.body.classList.contains("dark-mode")) {
        button.textContent = "☀️ Light Mode";
    } else {
        button.textContent = "🌙 Dark Mode";
    }
}
