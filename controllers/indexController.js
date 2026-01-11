import { matchedData } from 'express-validator';
import db from '../db/queries.js';

const indexController = (() => {
  async function indexMessageGet(req, res) {
    const messages = await db.getAllMessages();
    const data = { title: 'Mini MessageBoard', messages }
    res.render('index', data);
  }

  const newMessageGet = (req, res) => {
    const data = { title: 'Create Mini Message' };
    res.render('new', data);
  }

  async function newMessagePost(req, res) {
    const { username, text } = matchedData(req);
    await db.createMessage({ username, text });
    res.redirect('/');
  }

  async function showMessageGet(req, res) {
    const { id } = req.params;
    const message = await db.showMessage(id);
    const data = { title: 'View Mini Message', message }
    res.render('show', data);
  }

  return {
    indexMessageGet,
    newMessageGet,
    newMessagePost,
    showMessageGet
  }
})();

export default indexController;
