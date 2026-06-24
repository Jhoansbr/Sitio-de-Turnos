import jwt from "jsonwebtoken";

// Verifica que la petición tenga un token JWT válido
// y agrega req.businessId para usarlo en los controladores siguientes
export function requireAuth(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ error: "No se proporcionó un token de autenticación" });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.businessId = decoded.businessId;
        next();
    } catch (error) {
        return res.status(401).json({ error: "Token inválido o expirado" });
    }
}