
// Welcome message
console.log("Welcome to my portfolio!");

// Display current year in footer
const footer = document.querySelector("footer p");

footer.innerHTML = `&copy; ${new Date().getFullYear()} John Doe. All Rights Reserved.`;

// Simple project card interaction
const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach((card) => {
    card.addEventListener("click", () => {
        alert("You clicked: " + card.querySelector("h3").textContent);
    });
});
