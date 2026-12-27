const express = require('express')
const cors = require('cors')
const multer = require('multer')
const fs = require('fs')
require('dotenv').config()

const app = express()
const port = 4040
const { randomUUID } = require('node:crypto')
const path = require('node:path')
const types = new Map([['image/png', '.png'], ['image/jpeg', '.jpg'], ['image/webp', '.webp']])
const upload = multer({
  storage: multer.diskStorage({
    destination: path.join(__dirname, 'images'),
    filename(req, file, cb) {
      cb(null, randomUUID() + types.get(file.mimetype))
    },
  }),
  fileFilter(req, file, cb) {
    cb(null, types.has(file.mimetype))
  },
  limits: { fileSize: 5 * 1024 * 1024 },
})

app.use(
  cors({
    origin: '*',
    optionsSuccessStatus: 200,
  })
)

app.get('/', (req, res) => {
  try {
    let data = fs.readFileSync(path.join(__dirname, 'data.json'), { encoding: 'utf8', flag: 'r' })
    res.status(200).send(data)
  } catch (err) {
    res.sendStatus(500)
  }
})

app.post('/add', upload.single('image'), async (req, res) => {
  try {
    let data = fs.readFileSync(path.join(__dirname, 'data.json'), { encoding: 'utf8', flag: 'r' })
    if (!req.file) return res.sendStatus(400)
    let obj = JSON.parse(data)
    obj.push({ url: req.file.filename, description: String(req.body.description || '') })
    data = JSON.stringify(obj)
    fs.writeFileSync(path.join(__dirname, 'data.json'), data)
    res.status(200).end()
  } catch (err) {
    res.sendStatus(500)
  }
})

app.get('/:name', (req, res) => {
  try {
    const name = req.params.name
    res.sendFile(name, { root: path.join(__dirname, 'images') })
  } catch (err) {
    res.sendStatus(500)
  }
})

if (require.main === module) app.listen(process.env.PORT || port, () => {
  console.log(`Server is listening at http://localhost:${port} `)
})

module.exports = app
