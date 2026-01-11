import { Router } from 'express';
import indexController from '../controllers/indexController.js';
import { validationRules, validate } from '../validators/indexValidator.js';

const indexRouter = Router();

indexRouter.get('/', indexController.indexMessageGet);
indexRouter.get('/new', indexController.newMessageGet);
indexRouter.get('/show/:id', indexController.showMessageGet);
indexRouter.post('/new', validationRules, validate, indexController.newMessagePost);

export default indexRouter;
