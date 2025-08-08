let lastScrollTop = 0;
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", function () {
    let scrollTop = window.scrollY;

    if (scrollTop > lastScrollTop) {
        // Scrolling down - hide navbar
        navbar.style.top = "-70px";
    } else {
        // Scrolling up - show navbar
        navbar.style.top = "0";
    }
    lastScrollTop = scrollTop;
});
