import express from 'express';
import router from './api/index.js';
const app = express();
import requestTime from './middlewares/request-time.js';
import cors from 'cors';
import {notFoundHandler, errorHandler} from './middlewares/error-handlers.js';
import {logRequest} from './middlewares/logger.js';

app.use(cors());
// needed for reading request body in JSON format
app.use(express.json());

// serve static files (client & uploaded images folders)
app.use(express.static('public'));
app.use('/images', express.static('uploads'));

// custom middleware for whole app
app.use(requestTime);
app.use(logRequest);

// Redirect /api to /api/v1 docs
app.get('/api', (req, res) => {
    res.redirect('/api/v1');
});
// Ohjataan kaikki /api/v1/-alkuiset pyynnöt apin router middlewarelle (api/index.js)
app.use('/api/v1', router);

// Default for all routes not handled by routers above
app.use(notFoundHandler);
// Add error handler middleware as the last middleware in the chain
app.use(errorHandler);

// app is exported for testing purposes, server is started in server.js
export default app;
