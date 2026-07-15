import { Router } from "express";

const router = Router();

router.get('/', (req, res) => {
    res.json({ nome_cliente: 'Rafaela', produto: 'armário' });
})

export default router;