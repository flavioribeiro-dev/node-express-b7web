import { Router } from "express";;

const router = Router();

router.get('/', (req, res) => {
    res.json({ acao: `consulta todos os produtos cadastrados` })
})

// Rotas dinâmicas
router.get('/:id', (req, res) => {
    const { id } = req.params;
    res.json({ acao: `Seleciona um produto com o ID n. ${id}` })
})

export default router;