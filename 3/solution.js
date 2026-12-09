import { createPool, sql } from "slonik";
import { databaseUrl } from "./database.js";

export default async (book) => {
  // BEGIN (write your solution here)
const pool = await createPool(databaseUrl);
try {
  await pool.query(sql.unsafe`insert into books (title, author) values (${book.title}, ${book.author})`);
} finally {
  await pool.end();
}
  // END
};
