import { Response } from "express";
import prisma from "../lib/prisma";
import { AuthRequest } from "../middleware/authMiddleware";
import { createTaskSchema, updateTaskSchema } from "../schemas/taskSchema";

export const getTasks = async (req: AuthRequest, res: Response) => {
    try {
        const tasks = await prisma.task.findMany({
            where: { userId: req.userId },
        });
        res.json(tasks);
    } catch {
        res.status(500).json({ message: "Errore interno del server" });
    }
};

export const createTasks = async (req: AuthRequest, res: Response) => {
    try {
        const result = createTaskSchema.safeParse(req.body);

        if(!result.success) {
            return res.status(400).json({ errors: result.error.issues })
        }

        const { title, description } = result.data;

        const task = await prisma.task.create({
            data: {
                title,
                description,
                userId: req.userId as number,
            },
        });

        res.status(201).json(task);
    } catch {
        res.status(500).json({ message: "Errore interno del server" });
    }
};

export const updateTask = async (req: AuthRequest, res: Response) => {
    try {
        const id = String(req.params.id)

        const result = updateTaskSchema.safeParse(req.body);

        if(!result.success) {
            return res.status(400).json({ errors: result.error.issues })
        }

        const task = await prisma.task.findUnique({
            where: { id: parseInt(id) },
        });

        if (!task || task.userId !== req.userId) {
            return res.status(404).json({ message: "Task non trovato" });
        }

        const updatedTask = await prisma.task.update({
            where: { id: parseInt(id) },
            data: result.data
        });

        res.json(updatedTask);
    } catch {
        res.status(500).json({ message: "Errore interno del server" });
    }
};

export const deleteTask = async (req: AuthRequest, res: Response) => {
    try {
        const id = String(req.params.id)

        const task = await prisma.task.findUnique({
            where: { id: parseInt(id) },
        });

        if (!task || task.userId !== req.userId) {
            return res.status(404).json({ message: "Task non trovato" });
        }

        await prisma.task.delete({
            where: { id: parseInt(id) },
        });

        res.json({ message: "Task eliminato con successo" });
    } catch {
        res.status(500).json({ message: "Errore interno del server" });
    }
};
