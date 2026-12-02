import bcrypt from 'bcrypt';
import {addUser, removeUser} from '../models/user-model.js';

const postUser = async (req, res) => {
  req.body.password = await bcrypt.hash(req.body.password, 10);
  const result = await addUser(req.body);
  if (result) {
    res.status(201);
    res.json({message: 'New user added.', user_id: result.user_id});
  } else {
    res.sendStatus(400);
  }
};

const deleteUser = async (req, res) => {
  const userToBeDeletedId = Number(req.params.id);
  const currentUserId = res.locals.user.user_id;
  if (currentUserId == userToBeDeletedId || res.locals.user.role === 'admin') {
    const result = await removeUser(userToBeDeletedId);
    if (result) {
      res.json({message: 'User deleted.'});
    } else {
      const error = new Error('User not found.');
      error.status = 404;
      throw error;
    }
  } else {
    const error = new Error('Forbidden.');
    error.status = 403;
    throw error;
  }
};

export {postUser, deleteUser};
