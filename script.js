document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector("form");

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("patient-name").value;
        const email = document.getElementById("email").value;
        const phone = document.getElementById("phone").value;
        const department = document.getElementById("department").value;
        const date = document.getElementById("appointment-date").value;

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        alert(
            "Appointment Booked Successfully!\n\n" +
            "Patient Name: " + name +
            "\nEmail: " + email +
            "\nPhone: " + phone +
            "\nDepartment: " + department +
            "\nAppointment Date: " + date
        );

        form.reset();

    });

});