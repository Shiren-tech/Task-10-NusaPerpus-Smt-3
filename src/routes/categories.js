import express from 'express'
import prisma from '../lib/prisma.js'

const router = express.Router()

//GET all categories 
router.get('/', async (req, res) => {
    const categories = await prisma.category.findMany()

    res.json({
        message: 'Categories retrieved successfully',
        data: categories
    })
})

//GET category by ID
router.get('/:id', async (req, res) => {
    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id <= 0 ) {
        return res.status(400).json({
            message: 'Invalid category ID'
        })
    }

    const category = await prisma.category.findUnique({
        where: { id }
    })

    if (!category) {
        return res.status(404).json({
            message: 'Category not found'
        })
    }

    res.json({
        message: 'Category retrieved successfully',
        data: category
    })
})

//POST create category
router.post('/', async (req, res) => {
    const { name } = req.body

    if (!name) {
        return res.status(400).json({
            message: 'Category name is required'
        })
    }

    const category = await prisma.category.create({
        data: { name }
    })

    res.status(201).json({
        message: 'Category created successfully',
        data: category
    })
})

//PUT update category
router.put('/:id', async (req, res) => {
    const id = Number(req.params.id)
    const { name } = req.body

    if (!Number.isInteger(id) || id <= 0 ) {
        return res.status(400).json({
            message: 'Invalid category ID'
        })
    }

    if (!name) {
        return res.status(400).json({
            message: 'Category name is required'
        })
    }

    const category = await prisma.category.update({
        where: { id },
        data: { name }
    })

    res.json({
        message: 'Category updated successfully',
        data: category
    })
})

export default router