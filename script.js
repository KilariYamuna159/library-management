let currentFilter = "all";

window.onload = function () {
    displayBooks();
    updateDashboard();
};

function addBook() {
    const title = document.querySelectorAll("input")[0].value;
    const author = document.querySelectorAll("input")[1].value;

    if (title === "" || author === "") {
        alert("Please enter both fields");
        return;
    }

    const book = {
        title,
        author,
        status: "Available"
    };

    let books = JSON.parse(localStorage.getItem("books")) || [];

    books.push(book);

    localStorage.setItem("books", JSON.stringify(books));

    displayBooks();
    updateDashboard();

    document.querySelectorAll("input")[0].value = "";
    document.querySelectorAll("input")[1].value = "";
}

function displayBooks() {
    let books = JSON.parse(localStorage.getItem("books")) || [];

    const list = document.getElementById("book-list");
    list.innerHTML = "";

    books.forEach((book, index) => {

        if (currentFilter !== "all" && book.status !== currentFilter) {
            return;
        }

        const p = document.createElement("p");
        p.innerText = book.title + " by " + book.author;

        // Status button
        const statusBtn = document.createElement("button");
        statusBtn.innerText = book.status;

        statusBtn.onclick = function () {
            book.status = book.status === "Available" ? "Borrowed" : "Available";
            localStorage.setItem("books", JSON.stringify(books));
            displayBooks();
            updateDashboard();
        };

        // Delete button
        const delBtn = document.createElement("button");
        delBtn.innerText = "Delete";

        delBtn.onclick = function () {
            deleteBook(index);
        };

        p.appendChild(statusBtn);
        p.appendChild(delBtn);
        list.appendChild(p);
    });

    updateDashboard();
}

function deleteBook(index) {
    let books = JSON.parse(localStorage.getItem("books")) || [];

    books.splice(index, 1);

    localStorage.setItem("books", JSON.stringify(books));

    displayBooks();
    updateDashboard();
}

function updateDashboard() {
    let books = JSON.parse(localStorage.getItem("books")) || [];

    let total = books.length;
    let available = books.filter(b => b.status === "Available").length;
    let borrowed = books.filter(b => b.status === "Borrowed").length;

    document.getElementById("totalBooks").innerText = total;
    document.getElementById("availableBooks").innerText = available;
    document.getElementById("borrowedBooks").innerText = borrowed;
}

function searchBook() {
    const searchValue = document.getElementById("search").value.toLowerCase();
    const books = document.querySelectorAll("#book-list p");

    books.forEach(book => {
        if (book.innerText.toLowerCase().includes(searchValue)) {
            book.style.display = "block";
        } else {
            book.style.display = "none";
        }
    });
}

function filterBooks(filter) {
    currentFilter = filter;
    displayBooks();
}