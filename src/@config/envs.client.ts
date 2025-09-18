import z from "zod";

export const envSchema = z.object({
  URL: z.string().min(1, "DATABASE_URL is required"),
});

type EnvSchema = z.infer<typeof envSchema>;

const { data, error } = envSchema.safeParse({
  URL: process.env.NEXT_PUBLIC_URL,
});

if (error) {
  throw new Error(
    `Client environment variables validation failed: ${error.message}`
  );
}

export const envsClient: EnvSchema = data;
