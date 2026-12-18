# MT2-LABEXAM — Online Library Management Application

**MT2 Lab Examination, Set A**  
Full Stack Development: Web Designing Workshop-3, Semester 3  
Technology: Node.js, Express.js and MongoDB

## Project structure

```text
MT2-LABEXAM/
├── package.json
├── package-lock.json
├── .gitignore
├── README.md
├── expressApp.js
├── library.mongodb.js
└── screenshots/
    └── README.md
```

## Part A — Express REST API

Part A stores books in a JavaScript array (no database connection is used).

### Setup and run

1. Install Node.js.
2. Open a terminal in this project folder.
3. Run:

```bash
npm install
npm start
```

Expected terminal message:

```text
Express Server running at http://localhost:4000
```

Open `http://localhost:4000/` and `http://localhost:4000/about` in a browser.

### Routes

| Method | Endpoint | Purpose | Success status |
|---|---|---|---|
| GET | `/` | Welcome page (HTML) | 200 |
| GET | `/about` | Library details (HTML) | 200 |
| GET | `/books` | Get all books (JSON) | 200 |
| GET | `/books/:id` | Get one book | 200; 404 if absent |
| POST | `/books` | Add a book | 201; 400 invalid; 409 duplicate id |
| PUT | `/books/:id` | Update a book; id cannot change | 200; 404 if absent |
| DELETE | `/books/:id` | Delete a book | 200; 404 if absent |
| Any other route | — | JSON route-not-found response | 404 |

The error middleware returns 400 for malformed JSON and 500 for other server errors.

### Postman examples

Base URL: `http://localhost:4000`

**GET all:** `GET /books`

**GET one:** `GET /books/1`

**POST:** `POST /books`, choose Body → raw → JSON:

```json
{
  "id": 4,
  "title": "Web Basics",
  "author": "S. Gupta",
  "category": "Programming",
  "price": 350,
  "availableCopies": 2
}
```

**PUT:** `PUT /books/1`, Body → raw → JSON:

```json
{
  "title": "Node.js Basics - Updated",
  "author": "A. Sharma",
  "category": "Programming",
  "price": 475,
  "availableCopies": 4
}
```

**DELETE:** `DELETE /books/1`

Note: Part A uses an in-memory array. Any changes made through POST, PUT or DELETE reset when the server restarts.

## Part B — MongoDB queries

Part B is independent of the Express API. Run the commands in `library.mongodb.js` in `mongosh` or MongoDB Compass.

1. Start your MongoDB server and open `mongosh`.
2. Open `library.mongodb.js` in an editor.
3. Copy and run the setup section once in the `libraryDB` database.
4. Run Q5, Q6, Q7, Q8 and Q9 in order.
5. The optional final query displays the resulting collection.

**Important:** Do not rerun `insertMany()` on the same populated collection; the repeated `id` values will cause duplicate-key-like application-level duplicate records (unless you have separately created a unique index). Use a fresh database/collection for a clean demonstration.

### What each MongoDB question does

- **Q5:** Inserts JavaScript Essentials and lists Programming books.
- **Q6:** Finds books priced from 400 to 650 inclusive; displays only title and price.
- **Q7:** Finds available Database and History books and sorts by price descending.
- **Q8:** Increases every Programming book's price by 50 and uses `$addToSet` to avoid duplicate `bestseller` tags on book 1.
- **Q9:** Uses one `bulkWrite()` call to insert id 8, reduce id 3's copies by one, upsert id 20 with price 350, and delete all books with zero copies.

## GitHub submission

Create an empty GitHub repository named **MT2-LABEXAM**. Then run these commands from this folder:

```bash
git init
git add .gitignore package.json package-lock.json
git commit -m "Initial project setup"
git add expressApp.js
git commit -m "Add Express library API"
git add library.mongodb.js
git commit -m "Add MongoDB queries"
git add README.md screenshots
git commit -m "Add documentation and screenshots"
git branch -M main
git remote add origin https://github.com/<username>/MT2-LABEXAM.git
git push -u origin main
```

Replace `<username>` with your GitHub username. If `git remote add origin` says the remote already exists, use `git remote set-url origin https://github.com/<username>/MT2-LABEXAM.git`.

## Screenshots to add

Save your actual evidence in `screenshots/`:

- Running Express server in terminal
- Home page and About page in browser
- Postman GET all and GET by id
- Postman POST, PUT and DELETE
- One error response (for example, missing book or invalid JSON)
- MongoDB output for Q5, Q6, Q7, Q8 and Q9

Do not use fabricated screenshots; capture the outputs from your own run.
