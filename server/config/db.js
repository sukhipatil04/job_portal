const mysql = require('mysql2');
require('dotenv').config();
const pool = mysql.createPool({
  host: 'localhost',
  port:3307,
  user: 'root',
  password: '',
  database: 'job_portal',
  waitForConnections: true,
  connectionLimit: 10,
});

module.exports = pool.promise();