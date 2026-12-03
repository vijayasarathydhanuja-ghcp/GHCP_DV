# Book Lending Tracker

## Overview
The Book Lending Tracker is a simple tool designed to help friends lend and borrow books while keeping track of who has which book. This application allows users to add books, lend them to friends, return them, and view the list of available books.

## Features
- Add new books to the collection
- Lend books to friends
- Return borrowed books
- View the list of all books and their current status

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm (Node package manager)

### Installation
1. Clone the repository:
   ```
   git clone https://github.com/yourusername/book-lending-tracker.git
   ```
2. Navigate to the project directory:
   ```
   cd book-lending-tracker
   ```
3. Install the dependencies:
   ```
   npm install
   ```

### Running the Application
To start the application, run:
```
npm start
```
The server will start, and you can access the application at `http://localhost:3000`.

## Usage
- Use the provided routes to interact with the application:
  - `POST /books` to add a new book
  - `POST /books/lend` to lend a book
  - `POST /books/return` to return a book
  - `GET /books` to retrieve the list of books

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.