import colors from 'colors';

const logger = (req, res, next) => {
  // colorsパッケージを使用
  const methodColors = {
    GET: 'green',
    POST: 'yellow',
    PUT: 'blue',
    DELETE: 'red',
  };

  const color = methodColors[req.method] || white;

  console.log(
    `${req.method} ${req.protocol}://${req.get('host')}${req.originalUrl}`[
      color
    ]
  ); // host: localhost:7878, originalUrl: /api/posts
  next();
};

export default logger;
