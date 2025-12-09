// Example model schema from the Drizzle docs
// https://orm.drizzle.team/docs/sql-schema-declaration

import { sql } from "drizzle-orm";
import { index, sqliteTableCreator } from "drizzle-orm/sqlite-core";

/**
 * This is an example of how to use the multi-project schema feature of Drizzle ORM. Use the same
 * database instance for multiple projects.
 *
 * @see https://orm.drizzle.team/docs/goodies#multi-project-schema
 */
export const createTable = sqliteTableCreator((name) => `mimesis_${name}`);

export const posts = createTable(
  "post",
  (d) => ({
    id: d.integer({ mode: "number" }).primaryKey({ autoIncrement: true }),
    name: d.text({ length: 256 }),
    createdAt: d
      .integer({ mode: "timestamp" })
      .default(sql`(unixepoch())`)
      .notNull(),
    updatedAt: d.integer({ mode: "timestamp" }).$onUpdate(() => new Date()),
  }),
  (t) => [index("name_idx").on(t.name)],
);

export const ideas = createTable(
  "idea",
  (d) => ({
    id: d.integer({ mode: "number" }).primaryKey({ autoIncrement: true }),
    title: d.text({ length: 256 }).notNull(),
    description: d.text().notNull(),
    category: d
      .text({
        enum: [
          "WEBDEV",
          "NETWORKING",
          "MICROCONTROLLERS",
          "DATA SCIENCE",
          "MOBILE",
          "AI/ML",
          "SECURITY",
        ],
      })
      .notNull(),
    difficulty: d
      .text({
        enum: ["Beginner", "Intermediate", "Advanced"],
      })
      .notNull(),
    technologies: d.text().default("[]").notNull(), // JSON stringified array
    features: d.text().default("[]").notNull(), // JSON stringified array
    learningOutcomes: d.text().default("[]").notNull(), // JSON stringified array
    timeEstimate: d.text({ length: 100 }).default("").notNull(),
    userId: d.text().notNull(), // Clerk user ID
    status: d
      .text({
        enum: ["pending", "approved", "rejected"],
      })
      .default("pending")
      .notNull(),
    createdAt: d
      .integer({ mode: "timestamp" })
      .default(sql`(unixepoch())`)
      .notNull(),
    updatedAt: d.integer({ mode: "timestamp" }).$onUpdate(() => new Date()),
  }),
  (t) => [
    index("ideas_user_idx").on(t.userId),
    index("ideas_category_idx").on(t.category),
    index("ideas_status_idx").on(t.status),
  ],
);
