const mysql = require('mysql2');
const connection = mysql.createConnection({
host: 'localhost',
user: 'root',
password: '123456',
database: 'test_db'
});
connection.connect(err => {
if (err) console.error(err.message);
else console.log('Conectado a MySQL');
});
module.exports = connection;

