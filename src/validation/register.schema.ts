import { z } from 'zod'

export const registerSchema = z.object({
  name: z
    .string()
    .min(1, 'Nome é obrigatório'),
  email: z
    .string()
    .min(1, 'Email é obrigatório')
    .email('Email inválido'),
  password: z
    .string()
    .min(1, 'Senha é obrigatória')
    .min(8, 'Senha deve ter pelo menos 8 caracteres')
    .regex(/[A-Z]/, 'Senha deve ter pelo menos uma letra maiúscula')
    .regex(/[!@#$%^&*(),.?":{}|<>]/, 'Senha deve ter pelo menos um caractere especial'),
})

export type RegisterFormData = z.infer<typeof registerSchema>
