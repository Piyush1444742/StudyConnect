let user = JSON.parse(localStorage.getItem("user"));

if (!user) {
    window.location.href = "login.html";
}

document.getElementById("userName").innerText = user.username;
document.getElementById("userCollege").innerText = user.college;

// 🔥 LOAD POSTS ON PAGE LOAD
window.onload = function () {
    loadPosts();
};

// 🔥 CREATE POST
function createPost() {
    let content = document.getElementById("postInput").value;
    let image = document.getElementById("imageInput").files[0];

    if (!content && !image) {
        alert("Add caption or image!");
        return;
    }

    let formData = new FormData();
    formData.append("username", user.username);
    formData.append("content", content);
    if (image) formData.append("image", image);

    fetch("http://127.0.0.1:8000/api/create-post/", {
        method: "POST",
        body: formData
    })
    .then(res => res.json())
    .then(data => {
        if (data.message) {

            // ✅ CLEAR INPUTS
            document.getElementById("postInput").value = "";
            document.getElementById("imageInput").value = "";

            // ✅ CLOSE MODAL
            closeModal();

            // ✅ RELOAD POSTS (THIS IS KEY)
            loadPosts();

        } else {
            alert(data.error);
        }
    })
    .catch(() => {
        alert("Post failed!");
    });
}
// 🔥 LOAD POSTS
function loadPosts() {
    fetch(`http://127.0.0.1:8000/api/get-posts/?username=${user.username}`)
        .then(res => res.json())
        .then(posts => {
            let container = document.getElementById("postsContainer");
            container.innerHTML = "";

            posts.forEach(post => {
                container.innerHTML += `
                    <div class="post">
                        <h4>@${post.username}</h4>
                        <p>${post.content}</p>
                        ${post.image ? `<img src="http://127.0.0.1:8000${post.image}" class="post-img">` : ""}
                    </div>
                `;
            });
        });
}
// LOGOUT
function logout() {
    localStorage.removeItem("user");
    window.location.href = "login.html";
}

function goHome() {
    window.location.href = "home.html";
}

function focusPost() {
    document.getElementById("postModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("postModal").style.display = "none";
}