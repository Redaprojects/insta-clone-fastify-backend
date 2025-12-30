import Fastify from "fastify";
import cors from "@fastify/cors";
import { env } from "./config/env.js";
import { initializeDatabase } from "./core/database/db.js";
import { postsRoutes } from "./modules/posts/posts.routes.js";
import {z} from "zod";

// initialize fastify instance object
const fastify = Fastify({
    logger: true,
});


// enalble F.E cores to call api
await fastify.register(cors);

fastify.register(postsRoutes, { prefix: "/posts" });


fastify.get("/", async (request, reply) => {
    return { hello: "world"};

});
// 




// run the server:
const start = async () => {
    try {
        initializeDatabase():
        await fastify.listen({ port: env.PORT, host: env.HOST });
        console.log(`Server running at http://${env.HOST}:${env.PORT}`);
    } catch (err) {
        fastify.log.error(err);
        process.exit(1);
    }
};
start();

const envSchema = z.object({
    PORT: z
        .string()
        .default("3000")
        .transform((val) => parseInt(val, 10)),

HOST: z.string().default("localhost"),

NODE_ENV: z
.enum(["development", "production", "test"])
.default("development"),

DATABASE_URL: z.string().default("./data/instagram.db"),

});
