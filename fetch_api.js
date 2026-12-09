
// TODO: Store the API's base URL in a constant

const API_URL = "https://matthew-dean-brown.github.io/lifechoices_api/";

// TODO: Use fetch() with .then() to get all books and log them to the console

fetch(API_URL)
    .then(response => {
        if (!response.ok) {
            throw new Error("Failed to get books");
        }
        return response.json();
    })
    .then(data => {
        console.log("All books:", data.books);
    })
    .catch(error => {
        console.log("Something went wrong: " + error.message);
    });

// TODO: Rewrite the same request as an async function using async/await

async function getBooks() {
    try {
        let response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to get books");
        }

        let data = await response.json();

        console.log("All books:", data.books);

    } catch (error) {
        console.log("Could not get books: " + error.message);
    }
}

getBooks();


// TODO: Fetch a single book by its id and log its title and year using a template literal

async function getBook(id) {
    try {
        let response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to get books");
        }

        let data = await response.json();

        let book = data.books.find(book => book.id === id);

        if (!book) {
            throw new Error("Book not found");
        }

        console.log(`Title: ${book.title}, Year: ${book.year}`);

    } catch (error) {
        console.log("Could not get book: " + error.message);
    }
}

getBook(1);


// TODO: Check response.ok and throw an error if the request fails (test it with /books/999)

getBook(999);

// TODO: Wrap your requests in try...catch and log a friendly error message
// TODO: Fetch the authors and the members at the same time using Promise.all()


async function getAuthorsAndMembers() {
    try {
        let response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Could not fetch data");
        }

        let data = await response.json();

        let results = await Promise.all([
            Promise.resolve(data.authors),
            Promise.resolve(data.members)
        ]);

        let authors = results[0];
        let members = results[1];

        console.log("Authors:", authors);
        console.log("Members:", members);

    } catch (error) {
        console.log("Something went wrong: " + error.message);
    }
}

getAuthorsAndMembers();
