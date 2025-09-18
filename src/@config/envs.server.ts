import z from "zod";

export const envSchema = z.object({
  DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),
});

type EnvSchema = z.infer<typeof envSchema>;

const { DATABASE_URL } = process.env;

const { data, error } = envSchema.safeParse({
  DATABASE_URL,
});

if (error) {
  throw new Error(
    `Server environment variables validation failed: ${error.message}`
  );
}

export const envsServer: EnvSchema = data;
