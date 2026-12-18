import express from 'express'

import bookRoutes from './routes/books.js'
import categoryRoutes from './routes/categories.js'
import authorRoutes from './routes/authors.js'

const app = express()
const PORT = 3000

//Middleware to read JSON request body
app.use(express.json())

//Main routes
app.use('/books', bookRoutes)
app.use('/categories', categoryRoutes)
app.use('/authors', authorRoutes)

//Welcome endpoint
app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to NusaPerpus API'
    })
})

//Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`)
})