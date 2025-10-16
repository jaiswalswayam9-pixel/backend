
const getbooks = (req, res) => {
    const books = [ { id: 1, titel: "The Great Gatsby", author: "F. Scott Fitzgerald", year: 1925, description: "A novel set in the Jazz Age that explores wealth, love, and the American Dream." },
  { id: 2, titel: "To Kill a Mockingbird", author: "Harper Lee", year: 1960, description: "A classic about racial injustice and moral growth in the Deep South." },
  { id: 3, titel: "1984", author: "George Orwell", year: 1949, description: "A dystopian novel about surveillance, totalitarianism, and control." },
  { id: 4, titel: "Pride and Prejudice", author: "Jane Austen", year: 1813, description: "A romantic novel that critiques class, marriage, and societal expectations." },
  { id: 5, titel: "Moby Dick", author: "Herman Melville", year: 1851, description: "The epic tale of Captain Ahab’s obsession with the white whale, Moby Dick." },
  { id: 6, titel: "The Catcher in the Rye", author: "J.D. Salinger", year: 1951, description: "A coming-of-age story following Holden Caulfield’s journey through New York City." },
  { id: 7, titel: "The Hobbit", author: "J.R.R. Tolkien", year: 1937, description: "A fantasy adventure about Bilbo Baggins’ quest with dwarves and a dragon." },
  { id: 8, titel: "War and Peace", author: "Leo Tolstoy", year: 1869, description: "An epic historical novel about Russian society during the Napoleonic Wars." },
  { id: 9, titel: "The Alchemist", author: "Paulo Coelho", year: 1988, description: "A philosophical story about following one’s dreams and personal legend." },
  { id: 10, titel: "Harry Potter and the Sorcerer’s Stone", author: "J.K. Rowling", year: 1997, description: "The first book in the Harry Potter series, introducing the wizarding world." },
  { id: 11, titel: "The Great Gatsby", author: "F. Scott Fitzgerald", year: 1925, description: "A novel set in the Jazz Age that explores wealth, love, and the American Dream." },
  { id: 12, titel: "To Kill a Mockingbird", author: "Harper Lee", year: 1960, description: "A classic about racial injustice and moral growth in the Deep South." },
  { id: 13, titel: "1984", author: "George Orwell", year: 1949, description: "A dystopian novel about surveillance, totalitarianism, and control." },
  { id: 14, titel: "Pride and Prejudice", author: "Jane Austen", year: 1813, description: "A romantic novel that critiques class, marriage, and societal expectations." },
  { id: 15, titel: "Moby Dick", author: "Herman Melville", year: 1851, description: "The epic tale of Captain Ahab’s obsession with the white whale, Moby Dick." },
  { id: 16, titel: "The Catcher in the Rye", author: "J.D. Salinger", year: 1951, description: "A coming-of-age story following Holden Caulfield’s journey through New York City." },
  { id: 17, titel: "The Hobbit", author: "J.R.R. Tolkien", year: 1937, description: "A fantasy adventure about Bilbo Baggins’ quest with dwarves and a dragon." },
  { id: 18, titel: "War and Peace", author: "Leo Tolstoy", year: 1869, description: "An epic historical novel about Russian society during the Napoleonic Wars." },
  { id: 19, titel: "The Alchemist", author: "Paulo Coelho", year: 1988, description: "A philosophical story about following one’s dreams and personal legend." },
  { id: 20, titel: "Harry Potter and the Sorcerer’s Stone", author: "J.K. Rowling", year: 1997, description: "The first book in the Harry Potter series, introducing the wizarding world." }];

    const pageNo = parseInt(req.query.pageNo) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const start = (pageNo - 1) * limit;
    const end = start + limit;

    res.status(200).json(books.slice(start, end));
};

module.exports = { getbooks };
