import { Router } from "express";

const router = Router();

router.get('/', (req, res) => console.log('consulta todas as compras'));
router.get('/:id', (req, res) => {
    const { id } = req.params;
    console.log(`Consultando a compra de número ${id}`);
})

export default router;