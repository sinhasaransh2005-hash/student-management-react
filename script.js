const startBtn = document.getElementById("startBtn");
const contactBtn = document.getElementById("contactBtn");
const themeBtn = document.getElementById("themeBtn");

// Get Started Button
startBtn.addEventListener("click", () => {

    alert("Welcome to MyWebsite!");

});

// Contact Button
contactBtn.addEventListener("click", () => {

    alert("Email: example@gmail.com");

});

// Dark Mode
themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        themeBtn.textContent="☀️";

    }

    else{

        themeBtn.textContent="🌙";

    }

});

// Navbar Links
const links = document.querySelectorAll("nav a");

links.forEach(link => {

    link.addEventListener("mouseover", () => {

        link.style.transform="scale(1.1)";

    });

    link.addEventListener("mouseout", () => {

        link.style.transform="scale(1)";

    });

});