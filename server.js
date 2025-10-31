import express from 'express'

const app = express()

const users = []

app.post('/usuarios', (req, res) => {
  console.log(req)

  res.send('ok post')

})

app.get('/usuarios', (req, res) => {
  res.send('Lista de usuarios')
})

app.listen(3000)