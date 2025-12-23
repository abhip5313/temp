const mysql = require("mysql")

const db = mysql.createConnection({
  host: "my-app-db.c83442sccgmx.us-east-1.rds.amazonaws.com",
  user: "admin",
  password: "Abhishek3064",   // तुमचा MySQL password
  database: "my-app-db"
});

db.connect(err => {
  if (err) {
    console.log("DB Error:", err);
  } else {
    console.log("MySQL Connected");
  }
});

module.exports = db;
