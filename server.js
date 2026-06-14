import express from 'express';
import cors from 'cors';
import fs from 'fs/promises';

const app = express();
app.use(cors());
app.use(express.json());

const ARCHIVO = 'mascotas.json';
const PORT = 3000;

// Función para leer las mascotas
async function leerMascotas() {
  try {
    const data = await fs.readFile(ARCHIVO, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    // Si el archivo no existe, devolvemos array vacío
    if (err.code === 'ENOENT') return [];
    throw err;
  }
}

// Función para guardar las mascotas
async function guardarMascotas(mascotas) {
  await fs.writeFile(ARCHIVO, JSON.stringify(mascotas, null, 2), 'utf-8');
}

// 1. GET /mascotas → todas las mascotas
app.get('/mascotas', async (req, res) => {
  try {
    const mascotas = await leerMascotas();
    res.json(mascotas);
  } catch (err) {
    res.status(500).json({ error: 'Error al leer las mascotas' });
  }
});

// 2. GET /mascotas/nombre/:nombre → mascota por nombre exacto
app.get('/mascotas/nombre/:nombre', async (req, res) => {
  try {
    const mascotas = await leerMascotas();
    const resultado = mascotas.filter(m => m.nombre.toLowerCase() === req.params.nombre.toLowerCase());
    if (resultado.length === 0) {
      return res.status(404).json({ error: 'No se encontró mascota con ese nombre' });
    }
    res.json(resultado);
  } catch (err) {
    res.status(500).json({ error: 'Error al buscar la mascota' });
  }
});

// 3. GET /mascotas/rut/:rut → mascotas por rut
app.get('/mascotas/rut/:rut', async (req, res) => {
  try {
    const mascotas = await leerMascotas();
    const resultado = mascotas.filter(m => m.rut === req.params.rut);
    if (resultado.length === 0) {
      return res.status(404).json({ error: 'No se encontraron mascotas para ese RUT' });
    }
    res.json(resultado);
  } catch (err) {
    res.status(500).json({ error: 'Error al buscar las mascotas' });
  }
});

// 4. POST /mascotas → agregar una mascota
app.post('/mascotas', async (req, res) => {
  try {
    const { nombre, rut } = req.body;
    if (!nombre || !rut) {
      return res.status(400).json({ error: 'Nombre y RUT son obligatorios' });
    }
    const mascotas = await leerMascotas();
    mascotas.push({ nombre, rut });
    await guardarMascotas(mascotas);
    res.status(201).json({ mensaje: 'Mascota registrada correctamente' });
  } catch (err) {
    res.status(500).json({ error: 'Error al guardar la mascota' });
  }
});

// 5. DELETE /mascotas/nombre/:nombre → eliminar por nombre exacto
app.delete('/mascotas/nombre/:nombre', async (req, res) => {
  try {
    const mascotas = await leerMascotas();
    const nombreBuscado = req.params.nombre.toLowerCase();
    const mascotaEncontrada = mascotas.find(m => m.nombre.toLowerCase() === nombreBuscado);
    if (!mascotaEncontrada) {
      return res.status(404).json({ error: 'No se encontró mascota con ese nombre' });
    }
    const nuevasMascotas = mascotas.filter(m => m.nombre.toLowerCase() !== nombreBuscado);
    await guardarMascotas(nuevasMascotas);
    res.json({ mensaje: `Mascota '${req.params.nombre}' eliminada` });
  } catch (err) {
    res.status(500).json({ error: 'Error al eliminar la mascota' });
  }
});

// 6. DELETE /mascotas/rut/:rut → eliminar todas las mascotas de un rut
app.delete('/mascotas/rut/:rut', async (req, res) => {
  try {
    const mascotas = await leerMascotas();
    const antes = mascotas.length;
    const nuevasMascotas = mascotas.filter(m => m.rut !== req.params.rut);
    if (nuevasMascotas.length === antes) {
      return res.status(404).json({ error: 'No se encontraron mascotas para ese RUT' });
    }
    await guardarMascotas(nuevasMascotas);
    res.json({ mensaje: `Se eliminaron ${antes - nuevasMascotas.length} mascota(s) del RUT ${req.params.rut}` });
  } catch (err) {
    res.status(500).json({ error: 'Error al eliminar las mascotas' });
  }
});

// Middleware para rutas no definidas
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

app.listen(PORT, () => {
  console.log(`Servidor de Mascotas corriendo en http://localhost:${PORT}`);
});