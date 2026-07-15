import express from "express";
import helmet from "helmet";
import path, { dirname } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const server = express();
server.use(helmet());
server.use(express.json());
server.use(express.static(path.join(__dirname, '../public')));

server.get('/', (req, res) => res.send('página inicial'));

// Rotas dinâmicas
server.get('/produtos/:id', (req, res) => {
    // const { id } = req.params;
    console.log(req.params.id)
})



server.listen(3000, () => {
    console.log('rodando 321')
})