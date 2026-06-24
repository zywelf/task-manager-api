import { z } from "zod";

export const registerSchema = z.object({
    name: z.string().min(2, "Il nome deve avere alemno 2 caratteri"),
    email: z.email("Email non valido"),
    password: z.string().min(6, "La password deve avere almeno 6 caratteri")
});

export const loginSchema = z.object({
    email: z.email("Email non valida"),
    password: z.string().min(1, "Password obbligatoria")
})

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;