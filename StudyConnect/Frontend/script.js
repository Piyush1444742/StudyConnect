// Set initial background
document.body.classList.add("step1-bg");


// NEXT STEP
function nextStep() {
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let error = document.getElementById("errorStep1");

    error.innerText = "";

    if (password !== confirmPassword) {
        error.innerText = "Passwords do not match!";
        return;
    }

    // Switch UI
    document.getElementById("step1").style.display = "none";
    document.getElementById("step2").style.display = "block";

    
}

// BACK STEP
function prevStep() {
    document.getElementById("step2").style.display = "none";
    document.getElementById("step1").style.display = "block";


}

// FINAL SUBMIT
function submitForm() {
    let college = document.getElementById("college").value;

if (college === "") {
    error.innerText = "Please select a college!";
    return;
}
    let error = document.getElementById("errorStep2");

    let data = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        username: document.getElementById("username").value,
        password: document.getElementById("password").value,
        college: document.getElementById("college").value,
        branch: document.getElementById("branch").value,
        year: document.getElementById("year").value,
        skills: document.getElementById("skills").value,
        bio: document.getElementById("bio").value
    };

    if (data.skills.trim() === "") {
        error.innerText = "Skills required!";
        return;
    }

    fetch("http://127.0.0.1:8000/api/register/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(response => {
        if (response.message) {
            alert("Registered Successfully 🎉");
        } else {
            error.innerText = response.error;
        }
    })
    .catch(() => {
        error.innerText = "Server error!";
    });
}