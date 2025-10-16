// 📌 Vänta tills allt i sidan har laddats
document.addEventListener("DOMContentLoaded", () => {
  const postList = document.getElementById("postList");
  const postForm = document.getElementById("postForm");

  let posts = [];

  // 🔹 1. Försök läsa från localStorage först
  const savedPosts = localStorage.getItem("posts");
  if (savedPosts) {
    posts = JSON.parse(savedPosts);
    renderPosts();
  } else {
    // 🔹 2. Annars hämta från posts.json
    fetch("posts.json")
      .then((response) => response.json())
      .then((data) => {
        posts = data;
        renderPosts();
      })
      .catch((error) => console.error("Fel vid hämtning av posts:", error));
  }

  // 🧱 3. Funktion för att visa alla inlägg
  function renderPosts() {
    postList.innerHTML = "";

    // Visa nyaste först
    const reversed = [...posts].reverse();

    reversed.forEach((post) => {
      const postDiv = document.createElement("div");
      postDiv.classList.add("card", "mb-4", "shadow-sm");
      postDiv.innerHTML = `
        <div class="card-body">
          <h5 class="card-title">${post.title}</h5>
          <h6 class="card-subtitle mb-2 text-muted">av ${post.author} • ${post.date}</h6>
          <p class="card-text mt-3">${post.content}</p>
        </div>
      `;
      postList.appendChild(postDiv);
    });
  }

  // ✍️ 4. När formuläret skickas
  postForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Läs värden
    const title = document.getElementById("title").value.trim();
    const author = document.getElementById("author").value.trim();
    const content = document.getElementById("content").value.trim();

    if (!title || !author || !content) return;

    // Skapa nytt inlägg
    const newPost = {
      title,
      author,
      content,
      date: new Date().toLocaleDateString("sv-SE"),
    };

    // Lägg till i listan
    posts.push(newPost);

    // Spara till localStorage
    localStorage.setItem("posts", JSON.stringify(posts));

    // Visa igen
    renderPosts();

    // Rensa formuläret
    postForm.reset();
  });
});
