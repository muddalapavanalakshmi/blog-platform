let blogs = JSON.parse(localStorage.getItem("blogs")) || [];

if (blogs.length === 0) {
    blogs = [
        {
            title: "Welcome to My Blog",
            content: "This is my first blog post. Start creating your own blogs!",
            likes: 0,
            comments: []
        }
    ];
    saveBlogs();
}

function saveBlogs() {
    localStorage.setItem("blogs", JSON.stringify(blogs));
}

function displayBlogs(data = blogs) {

    const container = document.getElementById("blogContainer");

    if (!container) return;

    container.innerHTML = "";

    data.forEach((blog, index) => {

        container.innerHTML += `
        <div class="blog">
            <h2>${blog.title}</h2>
            <p>${blog.content}</p>

            <button onclick="likeBlog(${index})">❤️ Like (${blog.likes})</button>
            <button onclick="editBlog(${index})">✏ Edit</button>
            <button onclick="deleteBlog(${index})">🗑 Delete</button>

            <div class="comment-box">
                <input type="text" id="comment${index}" placeholder="Write a comment">
                <button onclick="addComment(${index})">Comment</button>

                ${blog.comments.map(c =>
                    `<div class="comment">${c}</div>`
                ).join("")}
            </div>

        </div>
        `;
    });

}

function likeBlog(index) {
    blogs[index].likes++;
    saveBlogs();
    displayBlogs();
}

function deleteBlog(index) {
    if (confirm("Delete this blog?")) {
        blogs.splice(index, 1);
        saveBlogs();
        displayBlogs();
    }
}

function editBlog(index) {

    let title = prompt("Edit Title", blogs[index].title);
    let content = prompt("Edit Content", blogs[index].content);

    if (title && content) {
        blogs[index].title = title;
        blogs[index].content = content;
        saveBlogs();
        displayBlogs();
    }
}

function addComment(index) {

    let comment = document.getElementById("comment" + index).value;

    if (comment.trim() !== "") {

        blogs[index].comments.push(comment);

        saveBlogs();

        displayBlogs();
    }

}

function searchPost() {

    let value = document.getElementById("search").value.toLowerCase();

    let filtered = blogs.filter(blog =>
        blog.title.toLowerCase().includes(value) ||
        blog.content.toLowerCase().includes(value)
    );

    displayBlogs(filtered);

}

displayBlogs();
