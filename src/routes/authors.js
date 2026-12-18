import express from 'express'
import prisma from '../lib/prisma.js'

const router = express.Router()

//GET all authors
router.get('/', async (req, res) => {
    const author = await prisma.author.findMany()

    res.json({
        message: 'Authors retrieved successfully',
        data: author
    })
})

//GET author by ID
router.get('/:id', async (req, res) => {
    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id <= 0 ) {
        return res.status(400).json({
            message: 'Invalid author ID'
        })
    }

    const author = await prisma.author.findUnique({
        where: { id }
    })

    if (!author) {
        return res.status(404).json({
            message: 'Author not found'
        })
    }

    res.json({
        message: 'Author retrieved successfully',
        data: author
    })
})

//POST create author
router.post('/', async (req, res) => {
    const { name, bio } = req.body

    if (!name) {
        return res.status(400).json({
            message: 'Author name is required'
        })
    }

    const author = await prisma.author.create({
        data: { 
            name,
            bio
        }
    })

    res.status(201).json({
        message: 'Author created successfully',
        data: author
    })
})

//PUT update author
router.put('/:id', async (req, res) => {
    const id = Number(req.params.id)
    const { name, bio } = req.body

    if (!Number.isInteger(id) || id <= 0 ) {
        return res.status(400).json({
            message: 'Invalid author ID'
        })
    }

    if (!name && bio === undefined) {
        return res.status(400).json({
            message: 'At least one field is required'
        })
    }

    const author = await prisma.author.update({
        where: { id },
        data: { name, bio }
    })

    res.json({
        message: 'Author updated successfully',
        data: author
    })
})

export default router