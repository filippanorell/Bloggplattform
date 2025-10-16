document.addEventListener("DOMContentLoaded", () => {
  const postList = document.getElementById("postList");
  const postForm = document.getElementById("postForm");

  let posts = [];

  // Läs från localStorage om något finns sparat
  const savedPosts = localStorage.getItem("posts");
  if (savedPosts) {
    posts = JSON.parse(savedPosts);
    renderPosts();
  }

  // Funktion för att visa alla inlägg
  function renderPosts() {
    postList.innerHTML = "";

    const reversed = [...posts].reverse();

    reversed.forEach((post, index) => {
      const postDiv = document.createElement("div");
      postDiv.classList.add("card", "mb-4", "shadow-sm");

      postDiv.innerHTML = `
        <div class="card-body">
          <h5 class="card-title">${post.title}</h5>
          <h6 class="card-subtitle mb-2 text-muted">av ${post.author} • ${
        post.date
      }</h6>
          <p class="card-text mt-3">${post.content}</p>

          <!-- Like/Dislike -->
          <div class="mb-2">
            <button class="btn btn-sm btn-outline-success like-btn">👍 ${
              post.likes || 0
            }</button>
            <button class="btn btn-sm btn-outline-danger dislike-btn">👎 ${
              post.dislikes || 0
            }</button>
          </div>

          <!-- Kommentarer -->
          <div class="comments-section mb-2">
            <ul class="list-group mb-2 comment-list"></ul>
            <input type="text" class="form-control form-control-sm comment-input" placeholder="Skriv kommentar..." />
            <button class="btn btn-sm btn-primary mt-1 add-comment-btn">Lägg till kommentar</button>
          </div>

          <!-- Ta bort-knapp -->
          <button class="btn btn-sm btn-outline-secondary delete-post-btn">Ta bort inlägg</button>
        </div>
      `;

      postList.appendChild(postDiv);

      // Ta bort inlägg
      postDiv
        .querySelector(".delete-post-btn")
        .addEventListener("click", () => {
          posts.splice(posts.length - 1 - index, 1);
          localStorage.setItem("posts", JSON.stringify(posts));
          renderPosts();
        });

      // Like
      postDiv.querySelector(".like-btn").addEventListener("click", () => {
        post.likes = (post.likes || 0) + 1;
        localStorage.setItem("posts", JSON.stringify(posts));
        renderPosts();
      });

      // Dislike
      postDiv.querySelector(".dislike-btn").addEventListener("click", () => {
        post.dislikes = (post.dislikes || 0) + 1;
        localStorage.setItem("posts", JSON.stringify(posts));
        renderPosts();
      });

      // Kommentarer
      const commentInput = postDiv.querySelector(".comment-input");
      const addCommentBtn = postDiv.querySelector(".add-comment-btn");
      const commentList = postDiv.querySelector(".comment-list");

      if (!post.comments) post.comments = [];

      // Visa befintliga kommentarer
      commentList.innerHTML = "";
      post.comments.forEach((c, ci) => {
        const li = document.createElement("li");
        li.className =
          "list-group-item d-flex justify-content-between align-items-center";
        li.innerHTML = `
          ${c}
          <button class="btn btn-sm btn-outline-danger delete-comment-btn">X</button>
        `;
        commentList.appendChild(li);

        // Ta bort kommentar
        li.querySelector(".delete-comment-btn").addEventListener(
          "click",
          () => {
            post.comments.splice(ci, 1);
            localStorage.setItem("posts", JSON.stringify(posts));
            renderPosts();
          }
        );
      });

      // Lägg till ny kommentar
      addCommentBtn.addEventListener("click", () => {
        const value = commentInput.value.trim();
        if (!value) return;
        post.comments.push(value);
        commentInput.value = "";
        localStorage.setItem("posts", JSON.stringify(posts));
        renderPosts();
      });
    });
  }

  // När formuläret skickas
  postForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = document.getElementById("title").value.trim();
    const author = document.getElementById("author").value.trim();
    const content = document.getElementById("content").value.trim();

    if (!title || !author || !content) return;

    const newPost = {
      title,
      author,
      content,
      date: new Date().toLocaleDateString("sv-SE"),
      likes: 0,
      dislikes: 0,
      comments: [],
    };

    posts.push(newPost);
    localStorage.setItem("posts", JSON.stringify(posts));
    renderPosts();
    postForm.reset();
  });
});
