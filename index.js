import express from 'express';
import cors from 'cors';
import { conectarDB } from './common/db.js';
import asistenteRoutes from './asistente/routes.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.status(200).json({
    mensaje: 'API REST Express Concertcion - Asistentes'
  });
});

app.use('/api', asistenteRoutes);

conectarDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Servidor Express ejecutandose en puerto ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Error al conectar con MongoDB Atlas:', error);
    process.exit(1);
  });