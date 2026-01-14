const express = require('express')
const cors = require('cors')

const songRoutes = require("./routes/song.routes")

const app = express()
app.use(express.json())

app.use('/', songRoutes)

app.use(cors)

module.exports = app;