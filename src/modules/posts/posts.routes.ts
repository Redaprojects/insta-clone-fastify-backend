import { FastifyInstance, FastifyRequest, FastifyReply } from "fastify";
import { postsService } from "./posts.service.js";
import { createPostSchema } from "./posts.types.js";

export async function postsRoutes(fastify: FastifyInstance) {
  // POST /posts - Create a new post
  fastify.post("/", async (request: FastifyRequest, reply: FastifyReply) => {

    // Validate the request body
    const validation = createPostSchema.safeParse(request.body);

    if (!validation.success) {
      return reply.status(400).send({ error: validation.error.errors });
    }

    // Create the post
    const post = postsService.create(validation.data);

    // Return 201 Created
    return reply.status(201).send(post);
  });

  // Get all posts
  fastify.get("/", async (request: FastifyRequest, reply: FastifyReply) => {
    const posts = postsService.getAll();
    return reply.send(posts);
  });
}