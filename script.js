const countryStateData = {
    "India": ["Gujarat", "Maharashtra"],
    "USA": ["Texas", "California"]
};

const cityData = {
    "Gujarat": ["Vadodara", "Surat"],
    "Maharashtra": ["Mumbai", "Pune"],
    "Texas": ["Dallas", "Houston"],
    "California": ["LA", "San Diego"]
};

document.getElementById("country").addEventListener("change", function () {
    const stateDropdown = document.getElementById("state");
    stateDropdown.innerHTML = "";

    const states = countryStateData[this.value] || [];
    states.forEach(s => {
        let option = document.createElement("option");
        option.textContent = s;
        stateDropdown.appendChild(option);
    });
});

document.getElementById("state").addEventListener("change", function () {
    const cityDropdown = document.getElementById("city");
    cityDropdown.innerHTML = "";

    const cities = cityData[this.value] || [];
    cities.forEach(c => {
        let option = document.createElement("option");
        option.textContent = c;
        cityDropdown.appendChild(option);
    });
});

// Password Strength Check
document.getElementById("password").addEventListener("input", function () {
    const strength = document.getElementById("strength");
    const val = this.value;

    if (val.length < 4) strength.textContent = "Weak";
    else if (val.length < 8) strength.textContent = "Medium";
    else strength.textContent = "Strong";
});

// Form Validation Logic
document.querySelectorAll("input, select").forEach(el => {
    el.addEventListener("input", validateForm);
});

function validateForm() {
    let valid = true;
    document.querySelectorAll("input[required], select[required]").forEach(el => {
        if (!el.value) {
            el.classList.add("invalid");
            valid = false;
        } else {
            el.classList.remove("invalid");
        }
    });

    const pass = document.getElementById("password").value;
    const confirm = document.getElementById("confirmPassword").value;

    if (pass !== confirm) {
        valid = false;
    }

    if (!document.getElementById("terms").checked) {
        valid = false;
    }

    document.getElementById("submitBtn").disabled = !valid;
}

document.getElementById("regForm").addEventListener("submit", function (e) {
    e.preventDefault();
    document.getElementById("form-alert").innerHTML =
        "<p class='success'>Registration Successful!</p>";
});
