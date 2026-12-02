import promisePool from '../../utils/database.js';

const findUserByUsername = async (username) => {
  const [rows] = await promisePool.execute(
    'SELECT * FROM wsk_users WHERE username = ?',
    [username]
  );
  return rows[0];
};

const findUserById = async (userId) => {
  const [rows] = await promisePool.execute(
    'SELECT * FROM wsk_users WHERE user_id = ?',
    [userId]
  );
  return rows[0];
};

const findUserByEmail = async (email) => {
  const [rows] = await promisePool.execute(
    'SELECT * FROM wsk_users WHERE email = ?',
    [email]
  );
  return rows[0];
};

const addUser = async (user) => {
  const {name, username, email, password} = user;
  const sql = `INSERT INTO wsk_users (name, username, email, password)
               VALUES (?, ?, ?, ?)`;
  const params = [name, username, email, password];
  const [result] = await promisePool.execute(sql, params);
  // console.log('insert query result', result);
  if (result.affectedRows === 0) {
    return false;
  }
  return {user_id: result.insertId};
};

const removeUser = async (userId) => {
  const sql = `DELETE FROM wsk_users WHERE user_id = ?`;
  const [result] = await promisePool.execute(sql, [userId]);
  //console.log('delete query result', result);
  if (result.affectedRows === 0) {
    return false;
  }
  return true;
};

export {findUserByUsername, findUserByEmail, findUserById, addUser, removeUser};
