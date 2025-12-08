import { pool } from "../../config/db";

const add_new_vehicles = async (payload: Record<string, unknown>) => {
    const {
        vehicle_name,
        type,
        registration_number,
        daily_rent_price,
        availability_status,
    } = payload;
    if ((daily_rent_price as number) < 0) null;
    return pool.query(
        `INSERT INTO vehicles(vehicle_name,type,registration_number,daily_rent_price,availability_status) VALUES ($1, $2, $3, $4, $5) RETURNING *`,
        [
            vehicle_name,
            type,
            registration_number,
            daily_rent_price,
            availability_status,
        ]
    );
};
const get_vehicles = async () => {
    return await pool.query(`SELECT * from vehicles`);
};

const get_vehicles_by_id = async (vehicleId: string) => {
    return await pool.query(`SELECT * from vehicles WHERE id=$1`, [vehicleId]);
};

export const vehicles_service = {
    add_new_vehicles,
    get_vehicles,
    get_vehicles_by_id,
};
