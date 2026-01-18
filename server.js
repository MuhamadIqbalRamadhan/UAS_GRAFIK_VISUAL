const express = require('express');
const app = express();
const apiRoutes = require('./routes/api');

app.set('view engine', 'ejs');
app.use(express.static('public'));

app.use('/api', apiRoutes);

app.get('/', (req, res) => {
  res.render('index');
});

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
