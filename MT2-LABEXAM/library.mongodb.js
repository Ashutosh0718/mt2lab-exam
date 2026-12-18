// Run this file in mongosh, not with `node`.
// Run the setup section only once in a fresh libraryDB database.
// Then execute Q5, Q6, Q7, Q8 and Q9 in order.

// Database setup and initial records
// Switch database using a mongosh-compatible JavaScript call.
db = db.getSiblingDB("libraryDB");

db.books.insertMany([
  {
    id: 1, title: "Node.js Basics", author: "A. Sharma",
    category: "Programming", price: 450, availableCopies: 3
  },
  {
    id: 2, title: "Express in Action", author: "R. Khan",
    category: "Programming", price: 600, availableCopies: 0
  },
  {
    id: 3, title: "Database Design", author: "S. Iyer",
    category: "Database", price: 550, availableCopies: 5
  },
  {
    id: 4, title: "MongoDB Guide", author: "N. Verma",
    category: "Database", price: 700, availableCopies: 1
  },
  {
    id: 5, title: "Indian History", author: "P. Das",
    category: "History", price: 300, availableCopies: 4
  },
  {
    id: 6, title: "World Atlas", author: "M. Ali",
    category: "Reference", price: 800, availableCopies: 0
  }
]);

// Q5. New arrival: insert the new book, then display Programming books.
db.books.insertOne({
  id: 7,
  title: "JavaScript Essentials",
  author: "K. Roy",
  category: "Programming",
  price: 500,
  availableCopies: 2
});

db.books.find({ category: "Programming" });

// Q6. Budget search: show title and price for prices 400 through 650 inclusive.
db.books.find(
  { price: { $gte: 400, $lte: 650 } },
  { _id: 0, title: 1, price: 1 }
);

// Q7. Available Database and History books, highest price first.
db.books.find({
  category: { $in: ["Database", "History"] },
  availableCopies: { $gte: 1 }
}).sort({ price: -1 });

// Q8. Add 50 to every Programming book; add bestseller tag to id 1
// without adding a duplicate value.
db.books.updateMany(
  { category: "Programming" },
  { $inc: { price: 50 } }
);

db.books.updateOne(
  { id: 1 },
  { $addToSet: { tags: "bestseller" } }
);

// Q9. One bulkWrite() call; operations are processed in the listed order.
db.books.bulkWrite([
  {
    insertOne: {
      document: {
        id: 8,
        title: "Web Development Fundamentals",
        author: "A. Verma",
        category: "Programming",
        price: 650,
        availableCopies: 3
      }
    }
  },
  {
    updateOne: {
      filter: { id: 3 },
      update: { $inc: { availableCopies: -1 } }
    }
  },
  {
    updateOne: {
      filter: { id: 20 },
      update: {
        $set: {
          id: 20,
          title: "Bulk Update Sample",
          author: "Library Admin",
          category: "Reference",
          price: 350,
          availableCopies: 1
        }
      },
      upsert: true
    }
  },
  {
    deleteMany: {
      filter: { availableCopies: 0 }
    }
  }
]);

// Optional verification after Q9:
db.books.find().sort({ id: 1 });
