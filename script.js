const adminAccount = { username: "admin", password: "admin123" };
const userAccount = { username: "user", password: "user123" };

document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  const bookList = document.getElementById("bookList");
  const addBookBtn = document.getElementById("addBook");
  const logoutBtn = document.getElementById("logoutBtn");
  const adminPanel = document.getElementById("adminPanel");

  let books = JSON.parse(localStorage.getItem("books")) || [];
  let currentUser = localStorage.getItem("currentUser");

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("username").value.trim();
      const password = document.getElementById("password").value.trim();
      const role = document.querySelector('input[name="role"]:checked').value;

      if (
        role === "admin" &&
        username === adminAccount.username &&
        password === adminAccount.password
      ) {
        localStorage.setItem("currentUser", "admin");
        window.location.href = "books.html";
      } else if (
        role === "user" &&
        username === userAccount.username &&
        password === userAccount.password
      ) {
        localStorage.setItem("currentUser", "user");
        window.location.href = "books.html";
      } else {
        document.getElementById("loginMsg").textContent =
          "Invalid username or password";
      }
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("currentUser");
      window.location.href = "login.html";
    });
  }

  if (bookList) {
    if (!currentUser) {
      window.location.href = "login.html";
      return;
    }

    adminPanel.style.display = currentUser === "admin" ? "block" : "none";
    renderBooks();

    if (addBookBtn) {
      addBookBtn.addEventListener("click", () => {
        const title = document.getElementById("bookTitle").value.trim();
        const author = document.getElementById("bookAuthor").value.trim();
        const content = document.getElementById("bookContent").value.trim();

        if (title && author && content) {
          books.push({ title, author, content, borrowed: false });
          localStorage.setItem("books", JSON.stringify(books));
          renderBooks();
          document.getElementById("bookTitle").value = "";
          document.getElementById("bookAuthor").value = "";
          document.getElementById("bookContent").value = "";
        }
      });
    }
  }

  function renderBooks() {
    bookList.innerHTML = "";

    books.forEach((book, index) => {
      const card = document.createElement("div");
      card.className = "book-card";

      const title = document.createElement("h3");
      title.textContent = book.title;

      const author = document.createElement("p");
      author.textContent = `by ${book.author}`;

      const readBtn = document.createElement("button");
      readBtn.textContent = "Read";
      readBtn.className = "btn";
      readBtn.addEventListener("click", () => {
        const reader = document.getElementById("bookReader");
        reader.querySelector("h3").textContent = book.title;
        reader.querySelector("p").textContent = book.content;
        reader.style.display = "block";
      });

      const borrowBtn = document.createElement("button");
      borrowBtn.textContent = book.borrowed ? "Return" : "Borrow";
      borrowBtn.className = "btn";
      borrowBtn.addEventListener("click", () => {
        book.borrowed = !book.borrowed;
        localStorage.setItem("books", JSON.stringify(books));
        renderBooks();
      });

      card.appendChild(title);
      card.appendChild(author);
      card.appendChild(readBtn);
      card.appendChild(borrowBtn);

      if (currentUser === "admin") {
        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.className = "btn";
        delBtn.style.background = "#dc3545";
        delBtn.addEventListener("click", () => {
          books.splice(index, 1);
          localStorage.setItem("books", JSON.stringify(books));
          renderBooks();
        });
        card.appendChild(delBtn);
      }

      bookList.appendChild(card);
    });
  }
});
