export interface Book {
    title: string;
    author: string;
    borrower?: string;
    status: 'available' | 'lent';
}

export interface User {
    id: string;
    name: string;
    borrowedBooks: string[]; // Array of book titles
}