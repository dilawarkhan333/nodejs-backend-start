// console.log("hello node beta")
require('dotenv').config()
const express = require('express')
const app = express()
const port = 4000

app.get('/', (req, res) => {
  res.send('Hello World meri nodee')
})
app.get('/hello', (req, res) => {
res.send("hello meri januh")
})
app.get('/baby', (req, res) => {
res.send("<h1>hello dilawar jan</h1>")
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
