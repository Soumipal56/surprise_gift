const img = document.querySelector(".image");
const img2 = document.querySelector(".image-2");
const img3 = document.querySelector(".image-3");
const img4 = document.querySelector(".image-4");
const icon = document.querySelector(".icon");
const cursor = document.querySelector(".cursor");
const mobile = document.querySelector(".mobile");
const gallery = document.querySelector(".gallery")
const button = document.querySelector(".btn") 
let timeout;

// Handle image clicks as before
img.addEventListener("click", () => {
    img.classList.toggle("active");
    img.style.top = "40%";
    img.style.left = "50%";
    img.style.zIndex = "1";
    img.style.width = "150px";
    img.style.height = "150px";
    img2.style.top = "10%";
    img2.style.transform = "scale(1)";
    img3.style.transform = "scale(1)";
    icon.style.transform = "scale(0)";
});

img3.addEventListener("click", () => {
    img4.style.transform = "scale(1)";
    img4.style.zIndex = "1";
    img3.style.transform = "scale(0)";
});

// Show the cursor only when mouse is inside .mobile
mobile.addEventListener("mousemove", (e) => {
    // Get bounding rect to calculate relative cursor position
    const rect = mobile.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    cursor.style.left = x + "px";
    cursor.style.top = y + "px";
    cursor.style.display = "block";

    // Clear any previous timeout to hide the cursor
    if (timeout) clearTimeout(timeout);

    // Hide the cursor after 1 second of inactivity
    timeout = setTimeout(() => {
        cursor.style.display = "none";
    }, 1000);
});

// Hide the cursor entirely when mouse leaves .mobile
mobile.addEventListener("mouseleave", () => {
    cursor.style.display = "none";
    if (timeout) clearTimeout(timeout);
});

button.addEventListener("click", () => {
    const gallery = document.querySelector(".gallery");
    gallery.style.display = "block"; // or "block", depending on your HTML/CSS
});