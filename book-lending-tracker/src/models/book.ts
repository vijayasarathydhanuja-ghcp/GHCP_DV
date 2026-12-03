class Book {
    title: string;
    author: string;
    borrower: string | null;
    status: 'available' | 'lent';

    constructor(title: string, author: string) {
        this.title = title;
        this.author = author;
        this.borrower = null;
        this.status = 'available';
    }

    lend(borrower: string): void {
        if (this.status === 'available') {
            this.borrower = borrower;
            this.status = 'lent';
        } else {
            throw new Error('Book is already lent out.');
        }
    }

    return(): void {
        if (this.status === 'lent') {
            this.borrower = null;
            this.status = 'available';
        } else {
            throw new Error('Book is not currently lent out.');
        }
    }
}

export default Book;