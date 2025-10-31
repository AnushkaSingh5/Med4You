// Simulated data for air quality metrics
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("pm25").textContent = "35";
    document.getElementById("co2").textContent = "410";
    document.getElementById("aqi").textContent = "Good";

    // Handle form submission
    const form = document.getElementById("contact-form");
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        alert("Thank you for reaching out! We will respond shortly.");
        form.reset();
    });
});
