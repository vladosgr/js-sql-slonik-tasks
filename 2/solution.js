import { createPool, sql } from "slonik";
import { databaseUrl } from "./database.js";

// BEGIN (write your solution here)
export default async function(articles){
    const database = await createPool(databaseUrl);
    const ids = [];
    for (const article of articles) {
        const { id } = await database.one(sql.unsafe`insert into articles (title, description) values (${article.title}, ${article.description}) returning id`);
        ids.push(id);
    }
    await database.end();
    return ids;
}
// END
