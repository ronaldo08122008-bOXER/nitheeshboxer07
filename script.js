
const form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    alert(
        "WELCOME TO PRO BOXING LEAGUE!\n\n" +
        "Your demo form preview is complete.\n" +
        "No real registration was submitted."
    );

});
