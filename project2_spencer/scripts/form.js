
/* ==========================================
   Michigan Wildlife Interest Form
   Reads form responses and displays a summary.
========================================== */

// Find the form and summary elements
const wildlifeForm = document.getElementById("wildlifeForm");
const formSummary = document.getElementById("formSummary");
const summaryText = document.getElementById("summaryText");

// Listen for form submission
wildlifeForm.addEventListener("submit", function(event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Read the form information
    const visitorName = document.getElementById("visitorName").value;
    const species = document.getElementById("species").value;

    const habitat = document.querySelector(
        'input[name="habitat"]:checked'
    ).value;

    const interests = document.querySelectorAll(
        'input[name="interests"]:checked'
    );

    const visitDate = document.getElementById("visitDate").value;
    const visitHours = document.getElementById("visitHours").value;
    const comments = document.getElementById("comments").value;

    // Collect selected interests
    let selectedInterests = [];

    interests.forEach(function(item) {
        selectedInterests.push(item.value);
    });

    // Handle optional answers
    if (selectedInterests.length === 0) {
        selectedInterests.push("No additional interests selected");
    }

    // Create the summary
    summaryText.textContent =
        "Name: " + visitorName + "\n" +
        "Wildlife Interest: " + species + "\n" +
        "Favorite Habitat: " + habitat + "\n" +
        "Additional Interests: " + selectedInterests.join(", ") + "\n" +
        "Planned Visit Date: " + (visitDate || "Not provided") + "\n" +
        "Exploration Hours: " + (visitHours || "Not provided") + "\n" +
        "Additional Comments: " + (comments || "None");

    // Display the results
    formSummary.hidden = false;
});
