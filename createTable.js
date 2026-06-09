const pool = require("./db");

const createTable = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS canciones (
        id SERIAL PRIMARY KEY,
        titulo VARCHAR(100),
        duracion VARCHAR(10),
        artista VARCHAR(100),
        genero VARCHAR(50),
        popularidad INT
      );
    `);
    console.log("✅ Tabla 'canciones' creada correctamente");
  } catch (err) {
    console.error("❌ Error al crear la tabla:", err);
  } finally {
    pool.end();
  }
};

createTable();