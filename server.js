const PORT = 3001;

let name = "Sadeka";
let batch = "25.1";

const express = require('express');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let storedName = '';

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Name: ${name}`);
    console.log(`Batch: ${batch}`);
});

app.get('/api/HI', (req, res) => {
    res.json({ message: "HELLO!" });
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.post('/greet', (req, res) => {
    storedName = req.body.name;
    res.redirect('/greeting');
});

app.get('/greeting', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
          <body>
            <h1>Hello, ${storedName}!</h1>
            <a href="/">Go Back</a>
          </body>
        </html>
    `);
});
