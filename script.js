const books = [
  { title: "JavaScript Basics", author: "John Doe", price: 299 },
  { title: "Learning Bootstrap", author: "Jane Smith", price: 399 },
  { title: "HTML & CSS", author: "Mark Lee", price: 249 },
  { title: "Advanced JavaScript", author: "Emily Clark", price: 499 }
];

function displayBooks() {
  const bookList = document.getElementById("bookList");

  for (let i = 0; i < books.length; i++) {
    const book = books[i];

    const col = document.createElement("div");
    col.className = "col-md-4 col-sm-6 mb-4";

    col.innerHTML = `
      <div class="card book-card h-100">
        <div class="card-body">
          <h5 class="card-title">${book.title}</h5>
          <p class="card-text">Author: ${book.author}</p>
          <p class="price">₹${book.price}</p>
        </div>
      </div>
    `;

    bookList.appendChild(col);
  }
}

displayBooks();
