const express = require('express')
const app = express()
const port = 3000

// endpoints
app.get('/', (req,res) => {
    res.send('init')
})

app.get('/about', (req,res) => {
     console.log('Parte about do site')
    res.send('about')
})

app.post('/data', (req,res) => {
    console.log('data do site')
    res.send('data')
})

app.get('/user', (req,res) => {
    res.redirect("/user/signup")
})

app.get('/user/signin/:userid', (req,res) => {
    const userid = req.params.userid
    res.send(`Seja bem vindo ${userid}`)
})

app.get('/user/signin', (req,res) => {
    console.log("forms muito bom pra logar")
    res.send('sign in')
})

app.get('/user/signup', (req,res) => {
    console.log('crie uma conta aqui')
    res.send('sign up')
})
 



app.listen(port, () => {
    console.log('Ta funcionando sa porra')
})