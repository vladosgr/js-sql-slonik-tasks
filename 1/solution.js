import { createPool, sql } from "slonik";
import { databaseUrl } from "./database.js";

// BEGIN (write your solution here)
export default async function createArticlesTable(){
    const pool = await createPool(databaseUrl)
    await pool.query(sql.unsafe`
        create table articles (
        id serial primary key,
        title varchar(255),
        description varchar(255))
    `);
    await pool.query(sql.unsafe`insert into articles (title, description) values ('title', 'description')`);
    await pool.end();
}
// END
