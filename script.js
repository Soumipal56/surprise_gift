const img = document.querySelector(".image");
const img2 = document.querySelector(".image-2");
const img3 = document.querySelector(".image-3");
const img4 = document.querySelector(".image-4");
const icon = document.querySelector(".icon");
const cursor = document.querySelector(".cursor");
const background = document.querySelector(".background");
let timeout;

img.addEventListener("click", () => {
    img.classList.toggle("active");
    img.style.top = "40%";
    img.style.left = "50%";
    img.style.zIndex = "1";
    img.style.width = "180px";
    img.style.height = "180px";
    img2.style.top = "10%";
    img2.style.transform = "scale(1)";
    img3.style.transform = "scale(1)";
    icon.style.transform = "scale(0)";
})

img3.addEventListener("click", () => {
   img4.style.transform = "scale(1)";
   img4.style.zIndex = "1";
   img3.style.transform = "scale(0)"; 
})

background.addEventListener("mousemove", (e) => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
    cursor.style.display = "block";

    function mouseStopped(){
        cursor.style.display = "none";
    }
    timeout = setTimeout(mouseStopped, 1000);
})

background.addEventListener("mouseout", () => {
    cursor.style.display = "none";
})