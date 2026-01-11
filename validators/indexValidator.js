import { body, validationResult } from 'express-validator';

const validationRules = [
  body('username').trim()
    .notEmpty().withMessage('Username is required')
    .isLength({ min: 2, max: 30 }).withMessage('Username must be between 2 to 30 characters'),

  body('text').trim()
    .notEmpty().withMessage('Message is required')
    .isLength({ max: 500 }).withMessage('Message should not exceed 500 characters'),
]

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) return next();

  const data = { title: 'Create Mini Message', errors: errors.array() }
  return res.status(422).render('new', data);
}

export {
  validationRules,
  validate
}
