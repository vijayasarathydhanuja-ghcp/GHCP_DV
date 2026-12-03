class IndexController {
    private books: any[] = [];

    addBook(title: string, author: string) {
        const newBook = { title, author, borrower: null, status: 'available' };
        this.books.push(newBook);
        return newBook;
    }

    lendBook(title: string, borrower: string) {
        const book = this.books.find(b => b.title === title && b.status === 'available');
        if (book) {
            book.borrower = borrower;
            book.status = 'lent';
            return book;
        }
        throw new Error('Book is not available for lending');
    }

    returnBook(title: string) {
        const book = this.books.find(b => b.title === title && b.status === 'lent');
        if (book) {
            book.borrower = null;
            book.status = 'available';
            return book;
        }
        throw new Error('Book is not currently lent out');
    }

    getBooks() {
        return this.books;
    }
}

export default IndexController;