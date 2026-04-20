const { default: axios } = require('axios')
const express = require('express')
const client = require('./client')
const app = express()

const port = 3000

app.get('/', async (req, res) => {

    const cacheValue = await client.get('todos')

    if (cacheValue){
        return res.json (cacheValue)
    }
    const {data}= await axios.get('https://jsonplaceholder.typicode.com/todos')
    res.json(data)

    await client.set('todos', JSON.stringify(data))
    await client.expire('todos',20)
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
