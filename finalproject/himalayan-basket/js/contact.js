
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("contact-form");

    if (!form) return;

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const name = document.getElementById("contact-name").value.trim();
        const email = document.getElementById("contact-email").value.trim();
        const subject = document.getElementById("contact-subject").value.trim();
        const message = document.getElementById("contact-message").value.trim();

        
        const contactMessage = {
            name: name,
            email: email,
            subject: subject,
            message: message,
            submittedAt: new Date().toISOString()
        };

        const savedMessages = JSON.parse(
            localStorage.getItem("himalayanContactMessages") || "[]"
        );

        savedMessages.push(contactMessage);

        localStorage.setItem(
            "himalayanContactMessages",
            JSON.stringify(savedMessages)
        );

        document.getElementById("contact-success")
            .classList.remove("d-none");

        form.reset();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});
