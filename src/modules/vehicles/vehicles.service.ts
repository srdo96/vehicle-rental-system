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

const update_vehicle_by_id = async (payload: any, vehicleId: string) => {
    if (payload.id) throw new Error("ID can't update");

    const {
        vehicle_name,
        type,
        registration_number,
        daily_rent_price,
        availability_status,
    } = payload;

    let count = 1;
    const values = [];
    const queryVariable = [];

    if (vehicle_name) {
        values.push(vehicle_name);
        queryVariable.push(`vehicle_name=$${count}`);
        count++;
    }
    if (type) {
        values.push(type);
        queryVariable.push(`type=$${count}`);
        count++;
    }
    if (registration_number) {
        values.push(registration_number);
        queryVariable.push(`registration_number=$${count}`);
        count++;
    }
    if (daily_rent_price) {
        values.push(daily_rent_price);
        queryVariable.push(`daily_rent_price=$${count}`);
        count++;
    }
    if (availability_status) {
        values.push(availability_status);
        queryVariable.push(`availability_status=$${count}`);
        count++;
    }
    if (vehicleId) {
        values.push(vehicleId);
    }

    return await pool.query(
        `UPDATE vehicles SET ${queryVariable.join(", ")} WHERE id=$${
            queryVariable.length + 1
        } RETURNING *`,
        values
    );
};

const delete_vehicle_by_id = async (vehicle_id: string) => {
    const vehicleInfo = await get_vehicles_by_id(vehicle_id);
    if (vehicleInfo.rows[0].availability_status === "available") {
        return await pool.query(`DELETE FROM vehicles WHERE id=$1`, [
            vehicle_id,
        ]);
    } else {
        throw Error("Vehicle is booked. Can't delete now.");
    }
};

export const vehicles_service = {
    add_new_vehicles,
    get_vehicles,
    get_vehicles_by_id,
    update_vehicle_by_id,
    delete_vehicle_by_id,
};
