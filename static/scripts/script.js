// window.addEventListener("scroll", function () {
//     let header = document.querySelector(".sub_header");
//     let scrollTop = window.scrollY;

//     if (scrollTop > 0) {
//         header.style.position = "fixed";
//         header.style.top = "0";
//         header.style.width = "100%";
//         header.style.backgroundColor = "#fff"; -- Optional: Maintain background
//         header.style.zIndex = "1000"; -- Keeps it above other elements
//     } else {
//         header.style.position = "relative"; -- Resets when at top
//     }
// });
// window.addEventListener("scroll", function () {
//     let header = document.querySelector(".sub_header");
//     let navbar = document.querySelector(".hero-section");

//     let navbarHeight = navbar.offsetHeight; -- Get navbar's height

//     if (window.scrollY >= navbarHeight) {
//         header.style.position = "fixed";
//         header.style.top = "0"; 
//         header.style.width = "100%";
//         header.style.backgroundColor = "#fff"; 
//         header.style.zIndex = "1000"; 
//         header.style.boxShadow = "0px 4px 6px rgba(0,0,0,0.1)"; // Optional: Adds a shadow effect
//     } else {
//         header.style.position = "relative"; 
//         header.style.boxShadow = "none"; 
//     }
// });

function openNav() {
    document.getElementById("sideNav").style.width = "100%"
    document.getElementById("sideNav").style.opacity = "1"
    document.getElementById("sideNav").style.zIndex = "99"
    document.getElementById("sideNav").style.visibility = "visible"
}
function closeNav() {
    document.getElementById("sideNav").style.width = "0%"
    document.getElementById("sideNav").style.opacity = "0"
    document.getElementById("sideNav").style.zIndex = "-99"
    document.getElementById("sideNav").style.visibility = "hidden"
}