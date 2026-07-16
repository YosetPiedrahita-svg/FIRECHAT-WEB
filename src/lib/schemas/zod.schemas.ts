import { z } from "zod";

//* definir el schema con sus reglas
export const loginSchema = z.object({
  email: z.string().trim().pipe(z.email("Invalid format")),
  password: z.string().min(6, "password not least 6 characters long"),
});

//* pasarlo a un type para toda la app
export type loginSchemaType = z.infer<typeof loginSchema>;

//* register
export const registerSchema = z
  .object({
    email: z.string().trim().pipe(z.email("Invalid format")),
    displayName: z
      .string()
      .min(1, "Display name is required")
      .max(20, "Display name must be a most 50 characters long"),

    password: z
      .string()
      .min(6, "Password must be a at least 6 characterest long"),

    confirmPassword: z.string(),
  })
  .refine((data) => data.password == data.confirmPassword, {
    message: "password and confirmPassword as a different",
    path: ["confirmPassword"],
  });

export type registerSchemaType = z.infer<typeof registerSchema>;

//* profile
export const profileSchema = z.object({
  displayName: z
    .string()
    .min(1, "Display name is required")
    .max(50, "Display name must be 50 characterest long"),
  photoURL: z.url().optional(),
});
export type profileSchemaType = z.infer<typeof profileSchema>;

//* task
export const taskSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .max(100, "Title must be at long 100 characterest long"),
  description: z
    .string()
    .max(500, "descripcion must be at long 500 characters long")
    .optional(),
});
export type taskSchemaType = z.infer<typeof taskSchema>;
