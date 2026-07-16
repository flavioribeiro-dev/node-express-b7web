import type { RequestHandler } from "express";

const interferir: RequestHandler = (req, res, next) => {
    const logged = true;

    if(logged) {
        console.log('pode entrar')
        next()
    } else {
        res.status(403).json({ error: 'acesso não autorizado' });
    }
}

export default interferir;