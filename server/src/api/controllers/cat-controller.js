import {unlink} from 'node:fs';
import {
  addCat,
  findCatById,
  findCatsByUserId,
  listAllCats,
  modifyCat,
  removeCat,
} from '../models/cat-model.js';

const getAllCats = async (req, res) => {
  const cats = await listAllCats();

  // esimerkki siitä että middleware on muokannut req-objektia
  // res.json({
  //   message: 'Tässä kissat',
  //   time: req.requestTime,
  //   data: cats,
  // });

  // add path to filenames before sending response
  res.json(
    cats.map((cat) => {
      return {
        ...cat,
        filename: `/images/${cat.filename}`,
      };
    })
  );
};

const getCatById = async (req, res) => {
  // 2. Haetaan kissa modelilta
  const cat = await findCatById(req.params.id);
  // 3. Jos kissaa ei löydy, palautetaan 404
  if (!cat) {
    return res.status(404).json({message: 'Kissaa ei löytynyt'});
  }
  // 4. Jos kissa löytyy, palautetaan sen tiedot
  res.json(cat);
};

const getCatsByUserId = async (req, res) => {
  const userId = req.params.userId;
  const cats = await findCatsByUserId(userId);
  if (!cats || cats.length === 0) {
    return res.status(404).json({message: 'Cats not found for the user.'});
  }
  // add path to filenames before sending response
  res.json(
    cats.map((cat) => {
      return {
        ...cat,
        filename: `/images/${cat.filename}`,
      };
    })
  );
};

const postCat = async (req, res, next) => {
  // check if file is rejected by multer
  if (!req.file) {
    const error = new Error('Invalid or missing file');
    error.status = 400;
    return next(error);
  }

  // console.log('request', req.body);
  // console.log(req.file);
  // console.log(req.file.filename);
  req.body.filename = req.file.filename;
  req.body.owner = res.locals.user.user_id;

  const result = await addCat(req.body);
  if (result.error) {
    return next(new Error(result.error));
  }
  res.status(201).json({message: 'New media item added.', ...result});
};

const deleteCat = async (req, res) => {
  const id = Number(req.params.id);
  const user = res.locals.user;
  const cat = await findCatById(id);
  //console.log('cat', cat);
  if ((cat && cat.owner_id === user.user_id) || user.role === 'admin') {
    // remove cat from database and delete the file from uploads folder
    await removeCat(id, user);
    unlink(`uploads/${cat.filename}`, (err) => {
      if (err) {
        console.error(`Error deleting file uploads/${cat.filename}:`, err);
      } else {
        console.log(`File uploads/${cat.filename} was deleted`);
      }
    });
    res.json({message: 'Cat removed!'});
  } else {
    res.status(404).json({error: 404, message: 'Not found.'});
  }
};

const putCat = async (req, res) => {
  // in real life, all input data (req.body) should be validated before using it
  const result = await modifyCat(Number(req.params.id), req.body);
  if (result) {
    res.json({message: 'Cat updated!'});
  } else {
    res.status(404).json({error: 404, message: 'Not found.'});
  }
};

export {getAllCats, getCatById, postCat, deleteCat, putCat, getCatsByUserId};
