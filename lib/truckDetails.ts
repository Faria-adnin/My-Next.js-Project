import { db } from "@/lib/database";
import "server-only";
import { RowDataPacket } from "mysql2";

interface TruckDetail extends RowDataPacket {
    driver_name: string | null;
    driver_gate_pass: string | null;
}

export async function getTruckDetails(date: string) {
    const [rows] = await db.execute<TruckDetail[]>(
        `SELECT driver_name, driver_gate_pass
         FROM do_truck_details_entry
         WHERE last_update >= ?
           AND last_update < DATE_ADD(?, INTERVAL 1 DAY)
         ORDER BY last_update DESC`,
        [date, date]
    );

    return rows;
}