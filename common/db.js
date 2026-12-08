import { MongoClient } from 'mongodb';

const uri =
  process.env.MONGODB_URI ||
  'mongodb+srv://admconcertcion:wGo7ir5DHyMbHdGC@concertcion-cl0.jectasw.mongodb.net/?retryWrites=true&w=majority';

const client = new MongoClient(uri);

let db;

export async function conectarDB() {
  if (db) return db;

  await client.connect();

  db = client.db('concertcion');

  console.log('Conectado a MongoDB Atlas - base de datos concertcion');

  return db;
}

export { client };