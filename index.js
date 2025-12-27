const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
app.use(cors());
app.use(express.json());

let con = mysql.createConnection({
		"host": "sql12.freesqldatabase.com",
		"user": "sql12813045",
		"password": "Bg93BYkIyh",
		"database": "sql12813045"
	});

app.post("/save", (req,res) => {
		let data = [req.body.name,req.body.feedback];
		let sql = "insert into person values(?,?)";
		con.query(sql, data, (error,response) => {
			if(error) res.send(error);
			else      res.send(response);
		});
	});

app.listen(9000, () => {console.log("ready @ 9000");});
