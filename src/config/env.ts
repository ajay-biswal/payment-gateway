import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
    PORT: z.coerce.number().int().positive().default(5000),
    NODE_ENV:z.enum(["development", "production", "test"]).default("development"),
    // DATABASE_URL:z.string().min(1),
    // REDIS_URL: z.string().min(1),
    // JWT_SECRET:z.string().min(1)
});

const parsedEnv = envSchema.safeParse(process.env);

if(!parsedEnv.success){
    console.error("Invalid environment variable");
    console.error(parsedEnv.error.format());
    process.exit();
}


export const env = parsedEnv.data;