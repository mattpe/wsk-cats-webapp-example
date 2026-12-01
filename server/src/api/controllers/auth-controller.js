import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import {findUserByUsername} from '../models/user-model.js';
import 'dotenv/config';

const postLogin = async (req, res) => {
  const user = await findUserByUsername(req.body.username);
  if (!user) {
    const error = new Error('Who are you?');
    error.status = 401;
    throw error;
  }

  const passwordMatch = await bcrypt.compare(req.body.password, user.password);
  if (!passwordMatch) {
    const error = new Error('Bad username/password!');
    error.status = 401;
    throw error;
  }

  const userWithNoPassword = {
    user_id: user.user_id,
    name: user.name,
    username: user.username,
    email: user.email,
    role: user.role,
  };

  const token = jwt.sign(userWithNoPassword, process.env.JWT_SECRET, {
    expiresIn: '24h', // TODO: token expiration time, e.g. 24 hours, can be configured in .env too
  });
  res.json({message: 'Logged in successfully.', user: userWithNoPassword, token});
};

const getMe = async (req, res) => {
  //console.log('getMe', res.locals.user);
  res.json({message: 'token ok', user: res.locals.user});
};

export {postLogin, getMe};
