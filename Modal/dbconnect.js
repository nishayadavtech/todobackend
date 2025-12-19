const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "1234",
  database: "todo_app"
});

db.connect((err) => {
  if (err) {
    console.log("Database not connected ", err.message);
  } else {
    console.log("Database connected ");
  }
});

module.exports = db;
