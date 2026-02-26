const form = document.querySelector("form");
const password = document.getElementById("password");
const confirm = document.getElementById("confirm");

form.addEventListener("submit", (e) => {
    let errors = [];

    // 1. Verify that the passwords match.
    if (password.value !== confirm.value) {
        errors.push("The passwords don't match!");
        confirm.style.borderColor = "var(--pink)";
        shakeElement(confirm);
    }

    // 2. Validate Terms and Conditions
    const terms = document.getElementById("terms");
    if (!terms.checked) {
        errors.push("You need to accept the terms.");
    }

    // If there are errors, cancel the shipment.
    if (errors.length > 0) {
        e.preventDefault();
        alert("SYSTEM ERROR:\n\n" + errors.join("\n"));
    } else {
        e.preventDefault(); // Apenas para demonstração
        alert("SUCCESS! Registration sent to the Retro Shop database.");
        form.reset();
    }
});

// Function to give a "shake" (shaking) effect in case of error.
function shakeElement(el) {
    el.style.transform = "translateX(5px)";
    setTimeout(() => (el.style.transform = "translateX(-5px)"), 50);
    setTimeout(() => (el.style.transform = "translateX(5px)"), 100);
    setTimeout(() => (el.style.transform = "translateX(0)"), 150);
}

// Clear error styles when typing again.
[password, confirm].forEach((input) => {
    input.addEventListener("input", () => {
        input.style.borderColor = "rgba(191, 201, 209, 0.12)";
    });
});
