import express from "express";
import helmet from "helmet";
import path, { dirname } from "path";
import { fileURLToPath } from "url";
import router from "./router.js";
import produtosRouter from "./routes/produtos.js";
import clientesRouter from "./routes/clientes.js";
import comprasRouter from './routes/compras.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const server = express();
server.use(helmet());
server.use(express.json());
server.use(express.static(path.join(__dirname, '../public')));

server.use('/', router);

server.listen(3000, () => {
    console.log('rodando 321')
})