
// Get registration form
const form = document.getElementById("registrationForm");

// Get message area
const message = document.getElementById("message");

// Handle form submission
form.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get user details
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const selectedEvent = document.getElementById("event").value;

    // Check all fields
    if (
        name === "" ||
        email === "" ||
        phone === "" ||
        selectedEvent === ""
    ) {
        message.style.color = "red";
        message.textContent = "Please fill all the fields!";
        return;
    }

    // Display success message
    message.style.color = "green";

    message.textContent =
        "Thank You " + name +
        "! Registration Successful for " +
        selectedEvent + ".";

    // Reset form
    form.reset();

});
