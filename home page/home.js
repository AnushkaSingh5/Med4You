// Function to toggle the dropdown menu visibility
function toggleDropdown() {
    const dropdownMenu = document.getElementById("dropdownMenu");
    dropdownMenu.style.display = dropdownMenu.style.display === "block" ? "none" : "block";
}

// Function to open the patient login popup form
function openForm() {
    document.getElementById("popupForm1").style.display = "flex";
    closeDropdown();
}
function submitSignUp() {
    // Close the Sign-Up form
    closeForm('popupForm3');
    // Reopen the Login form
    document.getElementById("popupForm1").style.display = "flex";
}

// Function to open the doctor registration form
function openDoctorForm() {
    document.getElementById("popupFormDoctor").style.display = "flex";
    closeDropdown();
}

// Function to close any popup form
function closeForm(formId) {
    document.getElementById(formId).style.display = "none";
}

function showSuccessPopup() {
    // Close the Doctor Registration form
    closeForm('popupFormDoctor');
    // Display the success popup
    document.getElementById("successPopup").style.display = "flex";
}
// Function to open the profile completion form after patient login
function openSecondForm() {
    closeForm('popupForm1');
    document.getElementById("popupForm2").style.display = "flex";
}

// Function to open the patient sign-up form
function openThirdForm() {
    closeForm('popupForm1');
    document.getElementById("popupForm3").style.display = "flex";
}

// Function to close the dropdown menu
function closeDropdown() {
    document.getElementById("dropdownMenu").style.display = "none";
}

// Close the dropdown if clicked outside
window.onclick = function(event) {
    if (!event.target.closest('.dropdown-button') && !event.target.closest('.popup-form-container')) {
        closeDropdown();
}}

// JavaScript for Infinite Loop of Cards
const movingCards = document.querySelector('.moving-cards');
const cardWidth = 270; // Width of a single card (including margin)
const totalCards = document.querySelectorAll('.reel-card').length;
const totalWidth = cardWidth * totalCards;

function resetCardsPosition() {
    movingCards.style.transition = 'none';
    movingCards.style.transform = translateX(0);
    setTimeout(() => {
        movingCards.style.transition = 'transform 30s linear';
    }, 50);
}

movingCards.addEventListener('transitionend', () => {
    const currentPosition = parseInt(movingCards.style.transform.replace('translateX(', '').replace('px)', ''));
    if (currentPosition === -totalWidth) {
        resetCardsPosition();
    }
});
