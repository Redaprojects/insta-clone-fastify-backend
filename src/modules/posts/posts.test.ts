import { describe, it, expect, beforeAll, afterAll } from "vitest";
import Fastify from "fastify";
import { postsRoutes } from "./posts.routes.js";
import { initializeDatabase } from "../../core/database/db.js";

describe("POST /posts", () => {
  const app = Fastify();

  beforeAll(async () => {
    // Initialize database tables
    initializeDatabase();

    await app.register(postsRoutes, { prefix: "/posts" });
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it("should create a new post and return 201", async () => {
    const newPost = {
      img_url: "https://example.com/image.jpg",
      caption: "My first post!",
    };

    const response = await app.inject({
      method: "POST",
      url: "/posts",
      payload: newPost,
    });

    expect(response.statusCode).toBe(201);

    const body = JSON.parse(response.payload);
    expect(body).toHaveProperty("id");
    expect(body.img_url).toBe(newPost.img_url);
    expect(body.caption).toBe(newPost.caption);
    expect(body).toHaveProperty("created_at");
  });
});