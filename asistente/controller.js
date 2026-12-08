import { ObjectId } from 'mongodb';
import { conectarDB } from '../common/db.js';
import { Asistente } from './asistente.js';

const dbClient = await conectarDB();
const asistentesCollection = dbClient.collection('asistentes');

export const handleInsertAsistenteRequest = async (req, res) => {
  try {
    const nuevoAsistente = {
      idEvento: req.body.idEvento ?? Asistente.idEvento,
      nombre: req.body.nombre ?? Asistente.nombre,
      edad: Array.isArray(req.body.edad)
        ? req.body.edad
        : req.body.edad !== undefined
          ? [req.body.edad]
          : Asistente.edad
    };

    const resultado = await asistentesCollection.insertOne(nuevoAsistente);
    res.status(201).json({
      _id: resultado.insertedId,
      ...nuevoAsistente
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const handleGetAsistentesRequest = async (req, res) => {
  try {
    const asistentes = await asistentesCollection.find({}).toArray();
    res.status(200).json(asistentes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const handleGetAsistentesByEventoIdRequest = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id || !ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Id mal formado' });
    }

    const asistentes = await asistentesCollection.find({ idEvento: id }).toArray();
    res.status(200).json(asistentes);
  } catch (error) {
    res.status(400).json({ error: 'Id mal formado' });
  }
};
