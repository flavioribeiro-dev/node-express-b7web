import { Router } from "express";;

const router = Router();

router.get('/', (req, res) => {
    res.json({ nome: "mouse", preco: 999 })
})

// Rotas dinâmicas
router.get('/:id', (req, res) => {
    const { id } = req.params;
    res.json({ id: id, nome: 'mouse' })
})

export default router;