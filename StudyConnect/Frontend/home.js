let user = JSON.parse(localStorage.getItem("user"));

if (!user) {
    window.location.href = "login.html";
}

document.getElementById("userName").innerText = user.username;
document.getElementById("userCollege").innerText = user.college;

// LOGOUT
function logout() {
    localStorage.removeItem("user");
    window.location.href = "login.html";
}

// CREATE POST
function createPost() {
    let content = document.getElementById("postInput").value;

    if (content.trim() === "") return;

    let postHTML = `
        <div class="post">
            <h4>@${user.username}</h4>
            <p>${content}</p>
        </div>
    `;

    document.getElementById("postsContainer").innerHTML += postHTML;

    document.getElementById("postInput").value = "";
}