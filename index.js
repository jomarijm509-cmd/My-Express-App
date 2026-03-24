const express = require('express');
const app = express();
const port = 3000;

// This line is the "magic" that connects your HTML to the browser
app.use(express.static('public'));

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});