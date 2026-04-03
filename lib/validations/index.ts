import z from "zod";

export const contactSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 chars"),
    phone: z
        .string()
        .optional()
        .or(z.literal(""))
        .refine((val) => !val || /^\d{10}$/.test(val), {
            message: "Must be exactly 10 digits",
        }),
    email: z.email("Invalid email address"),
    course: z.string().min(3, "Please select a course"),
    message: z
        .string()
        .min(10, "Please provide at least 10 characters")
        .max(500, "Message cannot exceed 500 characters"),
});
