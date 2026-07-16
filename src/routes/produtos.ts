import { Router } from "express";;

const router = Router();


router.post('/', (req, res) => {
    const { nome, categoria, preco } = req.body;
    res.json({ nome, categoria, preco });
})
// Rotas dinâmicas
router.get('/:id', (req, res) => {
    const { id } = req.params;
    res.json({ acao: `Seleciona um produto com o ID n. ${id}` })
})
router.get('/', (req, res) => {
    res.json({ acao: `consulta todos os produtos cadastrados` })
})


export default router;