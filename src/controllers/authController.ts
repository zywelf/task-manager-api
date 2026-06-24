import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../lib/prisma";
import { registerSchema, loginSchema } from "../schemas/authSchema";

export const register = async (req: Request, res: Response) => {
    try {
        const result = registerSchema.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({ errors: result.error.issues });
        }

        const { name, email, password } = result.data;

        const existingUser = await prisma.user.findUnique({
            where: { email },
        });

        if (existingUser) {
            return res.status(400).json({ message: "Email già registrata" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await prisma.user.create({
            data: { name, email, password: hashedPassword },
        });

        res.status(201).json({
            message: "Utente creato con successo",
            user: { id: user.id, name: user.name, email: user.email },
        });
    } catch (error) {
        console.error("Register error:", error);
        res.status(500).json({ message: "Errore interno del server" });
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const result = loginSchema.safeParse(req.body);

        if (!result.success) {
            return res
                .status(400)
                .json({ errors: result.error.issues });
        }

        const { email, password } = result.data;

        const user = await prisma.user.findUnique({
            where: { email },
        });

        if (!user) {
            return res.status(401).json({ message: "Credenziali non valide" });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return res.status(401).json({ message: "Credenziali non valide" });
        }

        const token = jwt.sign(
            { userId: user.id, email: user.email },
            process.env.JWT_SECRET as string,
            { expiresIn: "7d" },
        );

        res.json({
            message: "Login effettuato",
            token,
            user: { id: user.id, name: user.name, email: user.email },
        });
    } catch {
        res.status(500).json({ message: "Errore interno del server" });
    }
};
