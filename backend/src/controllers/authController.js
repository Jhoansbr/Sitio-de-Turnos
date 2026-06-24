import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Registrar un nuevo negocio
export async function register(req, res) {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ error: "Faltan campos requeridos: name, email, password" });
        }

        // Verificar que el email no esté ya registrado
        const existing = await prisma.business.findUnique({ where: { email } });
        if (existing) {
            return res.status(409).json({ error: "Ya existe un negocio registrado con ese email" });
        }

        // Encriptar la contraseña antes de guardarla
        const hashedPassword = await bcrypt.hash(password, 10);

        const business = await prisma.business.create({
            data: { name, email, password: hashedPassword },
        });

        // No devolver la contraseña en la respuesta
        const { password: _, ...businessWithoutPassword } = business;

        res.status(201).json({ business: businessWithoutPassword });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al registrar el negocio" });
    }
}

// Iniciar sesión
export async function login(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: "Faltan campos requeridos: email, password" });
        }

        const business = await prisma.business.findUnique({ where: { email } });
        if (!business) {
            return res.status(401).json({ error: "Credenciales inválidas" });
        }

        const passwordMatches = await bcrypt.compare(password, business.password);
        if (!passwordMatches) {
            return res.status(401).json({ error: "Credenciales inválidas" });
        }

        // Generar el token JWT, válido por 7 días
        const token = jwt.sign(
            { businessId: business.id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        const { password: _, ...businessWithoutPassword } = business;

        res.json({ token, business: businessWithoutPassword });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Error al iniciar sesión" });
    }
}