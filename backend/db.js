// backend/db.js
import mysql from "mysql2/promise";

const db = mysql.createPool({
  host: "localhost",
  user: "root",       // apna MySQL user
  password: "MadinaH786@", 
  database: "townone",
});

export default db;

