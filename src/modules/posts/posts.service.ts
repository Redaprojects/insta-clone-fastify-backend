import { db } from "../../core/database/db.js";
import { Post, CreatePostInput } from "./posts.types.js";

export const postsService = {
  create(data: CreatePostInput): Post {
    const stmt = db.prepare(`
      INSERT INTO posts (img_url, caption)
      VALUES (?, ?)
    `);

    const result = stmt.run(data.img_url, data.caption || null);

    return this.getById(result.lastInsertRowid as number) as Post;
  },

  getById(id: number): Post | undefined {
    const stmt = db.prepare("SELECT * FROM posts WHERE id = ?");
    return stmt.get(id) as Post | undefined;
  },

  getAll(): Post[] {
    const stmt = db.prepare("SELECT * FROM posts ORDER BY created_at DESC");
    return stmt.all() as Post[];
  },
};