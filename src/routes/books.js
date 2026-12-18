import express from 'express'
import prisma from '../lib/prisma.js'

const router = express.Router()

//GET all books
router.get('/', async (req, res) => {
    const books = await prisma.book.findMany()

    res.json({
        message: 'Books retrieved successfully',
        data: books
    })
})

//GET book by ID
router.get('/:id', async (req, res) => {
    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id <= 0 ) {
        return res.status(400).json({
            message: 'Invalid book ID'
        })
    }

    const book = await prisma.book.findUnique({
        where: { id }
    })

    if (!book) {
        return res.status(404).json({
            message: 'Book not found'
        })
    }

    res.json({
        message: 'Book retrieved successfully',
        data: book
    })
})

//POST create book
router.post('/', async (req, res) => {
    const { isbn, title, stock } = req.body

    if (!isbn || !title) {
        return res.status(400).json({
            message: 'ISBN and title are required'
        })
    }

    const book = await prisma.book.create({
        data: {
            isbn,
            title,
            stock: stock ?? 1
        }
    })

    res.status(201).json({
        message: 'Book created successfully',
        data: book
    })
})

//PUT update book
router.put('/:id', async (req, res) => {
    const id = Number(req.params.id)
    const { isbn, title, stock } = req.body

    if (!Number.isInteger(id) || id <= 0 ) {
        return res.status(400).json({
            message: 'Invalid book ID'
        })
    }

    if (!isbn && !title && stock === undefined) {
        return res.status(400).json({
            message: 'At least one field is required'
        })
    }

    const book = await prisma.book.update({
        where: { id },
        data: { isbn, title, stock }
    })

    res.json({
        message: 'Book updated successfully',
        data: book
    })
})

export default router