// 1. Handle the "Book Appointment" button on the Home section
function showpage(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: "smooth" });
    }
}

// 2. Smooth scrolling for all navigation bar links & Next/Previous links
const navLinks = document.querySelectorAll('a[href^="#"]');

navLinks.forEach(function(link) {
    link.addEventListener("click", function(event) {
        event.preventDefault(); // Stop instant jumping
        const targetId = this.getAttribute("href").substring(1); // Remove the '#'
        showpage(targetId);
    });
});

// 3. Handle the Appointment Form submission
const appointmentForm = document.getElementById("appointmentform");

appointmentForm.addEventListener("submit", function(event) {
    // Prevent the page from refreshing when the form is submitted
    event.preventDefault();

    // Get values from the appointment inputs
    const doctor = document.getElementById("doctor").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;

    // Check if the user actually picked a doctor
    if (doctor === "select doctor" || doctor === "") {
        alert("Please select a doctor before booking!");
        return; // Stop the function here
    }

    // Get the patient's name from the Patient Registration section
    // (Selects the very first text input inside the #patient section)
    const patientNameInput = document.querySelector('#patient input[type="text"]');
    const patientName = patientNameInput.value || "Patient";

    // Show a confirmation popup message
    alert(
        "Appointment Confirmed!\n\n" +
        "Patient Name: " + patientName + "\n" +
        "Doctor: " + doctor + "\n" +
        "Date: " + date + "\n" +
        "Time: " + time
    );

    // Clear the form fields after booking
    appointmentForm.reset();
});
