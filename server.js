const express = require('express');

const app = express()//creating a server instance
app.get('/', (req, res) => {//handling a GET request to the root path
    res.send('Hello World')//sending a response to the client
})
app.get('/about', (req, res) => {//handling a GET request to the about path
    res.send('About page')//sending a response to the client
})
app.listen(3000) // starting the server

