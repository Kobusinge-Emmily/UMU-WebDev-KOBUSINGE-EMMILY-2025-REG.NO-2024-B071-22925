window.onload = function(){
    alert("Welcome to Emmily Scents & Fragamence Lounge! Discover your signature scent today.")
};
function validateContactForm(){
    var name = document.forms["ContactForm"]["fullname"].value;
    var email = document.forms["ContactForm"]["email"].value;
    var message = document.forms["contactForm"]["message"].value;
    if(name == "" || email == "" || message == ""){
        alert("Please fill in your Name, Email, and Message before submitting!");
        return false;
    }
    if(!email.includes('@')) {
        alert("Enter a Valid email");
        return false;
    }
    alert("Thank you! Your message has been sent.");
    return true;
}
function changeBackground(){
    const colors = ["#f8f3f0","#ffe6f0","#fff0e6","#f0fff0"];
    document.body.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
}
function displayYear(){
    var yearSpan = document.getElementById("year");
    if(yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
}
window.onload = function(){
    displayYear();
    alert("Welcome to Emmily Scents & Fragrance Lounge! Discover your signature scent today.");
};
let shopBtn = document.getElementById("shopBtn");
let perfume1 = document.getElementById("perfume 1");
let perfume2 = document.getElementById("perfume 2")
shopBtn.onclick = function(e){
    e.preventDefault();
    if(perfume1.style.display ==="none")
    {
        perfume1.style.display = "block";
        perfume2.style.display = "block"
        shopBtn.textContent = "Hide Perfumes";
    } else {
        perfume1.style.display = "none";
        perfume2.style.display = "none";
        shopBtn.textContent = "Shop Now";

    }
};
const searchForm = document.querySelector('.search-form');
const searchInput = document.getElementById('search-input');

const siteItems = [
    { name: "Positioned Channel Cocco Modemoiselle", url: "Products.html#perfume1" },
    { name: "La vis better", url: "Products.html#perfume2" },
    { name: "Certier", url: "Products.html#perfume3" },
    { name: "Contact Page", url: "Contact.html" },
    { name: "About Us", url: "About Us.html" },
    { name: "Home", url: "index.html" }
];

searchForm.addEventListener('submit', e => {
    e.preventDefault();
    const query = searchInput.value.toLowerCase();

    const results = siteItems.filter(item => item.name.toLowerCase().includes(query));

    if (results.length > 0) {
        window.location.href = results[0].url;
    } else {
        alert("No results found.");
    }
});

