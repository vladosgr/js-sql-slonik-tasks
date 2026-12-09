import { createPool, sql } from "slonik";
import { databaseUrl } from "./database.js";

// BEGIN (write your solution here)
export default async function solution(user, roomNumber, price){
    const pool = await createPool(databaseUrl);
    try {await pool.transaction(async (tx) => {
        const { id } = await tx.one(sql.unsafe`insert into users (username, phone) values (${user.username}, ${user.phone}) returning id`);
        const room = await tx.maybeOne(sql.unsafe`select * from rooms where room_number = ${roomNumber} and status = 'free'`);
        if (!room) throw new Error('Нет свободных номеров');
        await tx.query(sql.unsafe`update rooms set status = 'reserved' where id = ${room.id}`);
        await tx.query(sql.unsafe`insert into orders (user_id, room_id, price) values (${id}, ${room.id}, ${price})`);
    });
} finally {
        await pool.end();
    }
}
// END
