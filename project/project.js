// 1. DOM Interaction: Change the text of the mission card
document.addEventListener("DOMContentLoaded", () => {
    const missionHeader = document.querySelector(".grid-cards .card h3");
    if (missionHeader) {
        missionHeader.textContent = "Our Mission (Updated via JS)";
    }

    // 2. LocalStorage: Check how many times the user visited
    let visits = Number(localStorage.getItem("visitCount")) || 0;
    visits++;
    localStorage.setItem("visitCount", visits);
    
    const footer = document.querySelector("footer p");
    if (footer && window.location.pathname.includes("index.html")) {
        footer.innerHTML += ` | You have visited this page ${visits} times.`;
    }

    // 3. Conditional Branching & Template Literals (for the Threat page)
    const revealBtn = document.getElementById("revealBtn");
    if (revealBtn) {
        revealBtn.addEventListener("click", () => {
            const hiddenText = document.getElementById("hiddenText");
            if (hiddenText.style.display === "none") {
                hiddenText.style.display = "block";
                revealBtn.textContent = "Hide Warning";
            } else {
                hiddenText.style.display = "none";
                revealBtn.textContent = "Reveal Warning";
            }
        });
    }

    // 4. Objects and Arrays (for the Solution page)
    const concernSelect = document.getElementById("concern");
    if (concernSelect) {
        const concerns = [
            { id: "ai", text: "Unchecked Artificial Intelligence" },
            { id: "environment", text: "Environmental Destruction" },
            { id: "privacy", text: "Digital Privacy" }
        ];

        // Clear existing and add via JS to show array usage
        concernSelect.innerHTML = '<option value="">--Select a Concern--</option>';
        concerns.forEach(concern => {
            let option = document.createElement("option");
            option.value = concern.id;
            option.textContent = concern.text;
            concernSelect.appendChild(option);
        });
    }
});
