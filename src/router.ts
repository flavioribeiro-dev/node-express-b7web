import { Router, type RequestHandler } from "express";
import produtosRouter from "./routes/produtos.js";
import clientesRouter from "./routes/clientes.js";
import comprasRouter from './routes/compras.js';
import interferir from "./middlewwares/interferir.js";

const router = Router();
router.use(interferir);     // essa instrução estabelece que o esse middleware será executado para todas as requisições

router.use('/produtos', produtosRouter);
router.use('/clientes', clientesRouter);
router.use('/compras', comprasRouter);
router.get('/', (req, res) => res.send('página inicial'));



export default router;