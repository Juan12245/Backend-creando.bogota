const express = require('express');
const app = express();
const dotenv = require('dotenv');

dotenv.config();

const auth = require('./routes/auth.routes');
const task = require('./routes/task.routes');
const cors = require('cors');

const dbConnection = require('./config/db');

app.use(cors());
app.use(express.json());

app.use('/api/auth', auth);
app.use('/api/task', task);

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  await dbConnection();
  app.listen(PORT, () => {
    console.log(`conectado exitosamente a el puerto: ${PORT}`);
  });
};

startServer();