import app from './app.js';
const hostname = '127.0.0.1';
const port = 3000;

const server = app.listen(port, hostname, () => {
  console.log(`Cats app server running at http://${hostname}:${port}/`);
});

export default server;
