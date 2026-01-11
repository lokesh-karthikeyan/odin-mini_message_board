import pool from './pool.js';

const db = (() => {
  async function getAllMessages() {
    const query = 'SELECT * FROM messages';
    const { rows } = await pool.query(query);
    return rows;
  }

  async function createMessage({ username, text }) {
    const query = {
      text: 'INSERT INTO messages (text, username, added) VALUES ($1, $2, $3)',
      values: [text, username, new Date()]
    }
    await pool.query(query);
  }

  async function showMessage(id) {
    const query = {
      text: 'SELECT * FROM messages WHERE id = $1',
      values: [id]
    }
    const { rows } = await pool.query(query);
    return rows[0];
  }

  return {
    getAllMessages,
    createMessage,
    showMessage
  }
})();

export default db;
