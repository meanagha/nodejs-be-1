// import pkg from "pg";
// const { Pool } = pkg;

// const pool = new Pool({
//   user: process.env.DB_USER,
//   host: process.env.DB_HOST,
//   database: process.env.DB_NAME,
//   password: process.env.DB_PASSWORD,
//   port: process.env.DB_PORT,
// });
// console.log(pool);
// // Check if the DB connection is successful
// pool.connect((err, client, release) => {
//   if (err) {
//     console.error("Error acquiring client", err.stack);
//   } else {
//     console.log("Database connected successfully!");
//     release(); // Release the client back to the pool
//   }
// });

//============================================Using a Client================================
// const { Client } = require("pg");
// const client = new Client({
//   user: "your_user",
//   host: "your_host",
//   database: "your_database",
//   password: "your_password",
//   port: 5432,
// });
// await client.connect(); // Connect the client
// const result = await client.query("SELECT * FROM users");

// ==========================================Using a Pool (recommended for Express.js applications)
// const { Pool } = require("pg");
// const pool = new Pool({
//   user: "your_user",
//   host: "your_host",
//   database: "your_database",
//   password: "your_password",
//   port: 5432,
// });
// const result = await pool.query("SELECT * FROM users");

const { Client } = require("pg");

const client = new Client({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

client
  .connect()
  .then(() => {
    console.log("Connected to PostgreSQL database!");
  })
  .catch((err) => {
    console.error("Error connecting to the database:", err);
  });

module.exports = client;
