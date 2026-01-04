import { Router } from 'express';

const indexRouter = Router();

const messages = [
  { text: "Hi there!", user: "Amando", added: new Date() },
  { text: "Hello World!", user: "Charles", added: new Date() },
]

indexRouter.get('/', (req, res) => {
  res.render('index', { title: 'Mini Messageboard', messages: messages })
});

indexRouter.get('/new', (req, res) => {
  res.render('new', { title: 'Create Mini Message' });
});

indexRouter.post('/new', (req, res) => {
  const { user, text } = req.body || {};

  if (user && text) {
    const message = { text, user, added: new Date() };
    messages.push(message);
    return res.redirect('/');
  }

  res.redirect('/new');
})

indexRouter.get('/show/:id', (req, res) => {
  const { id } = req.params;
  const index = parseInt(id, 10);

  const message = messages[index];
  if(!message) return res.status(400).send('Message not found!');

  res.render('show', { title: 'View Mini Message', message });
});

export default indexRouter;
