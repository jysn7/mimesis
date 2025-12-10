import { int, singlestoreTable, text } from "drizzle-orm/singlestore-core";


export const users = singlestoreTable("users", {
  id: int("id").primaryKey().autoincrement(),
  name: text("name"),
  age: int("age"),
})