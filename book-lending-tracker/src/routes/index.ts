import { Router } from 'express';
import IndexController from '../controllers/index';

const router = Router();
const indexController = new IndexController();

export function setRoutes(app) {
    app.use('/api/books', router);
    router.post('/add', indexController.addBook.bind(indexController));
    router.post('/lend', indexController.lendBook.bind(indexController));
    router.post('/return', indexController.returnBook.bind(indexController));
    router.get('/', indexController.getBooks.bind(indexController));
}