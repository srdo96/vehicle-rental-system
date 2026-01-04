import bcrypt from "bcrypt";
import { pool } from "../../config/db";

const get_all_users = async () => {
    return await pool.query(`SELECT id,name,email,phone,role FROM users`);
};

const get_user_by_id = async (user_id: string) => {
    return await pool.query(`SELECT * FROM users WHERE id=$1`, [user_id]);
};

const update_user_by_id = async (payload: any, user_id: string) => {
    const userDetails = await get_user_by_id(user_id);

    if (
        payload.user!.id !== userDetails.rows[0].id ||
        payload.user!.role !== "admin"
    ) {
        throw Error("Only admin or user can update profile");
    }
    if (payload.id) throw Error("Id can't update");

    const { name, email, password, phone, role } = payload;

    let count = 1;
    const values = [];
    const queryVariable = [];

    if (name) {
        values.push(name);
        queryVariable.push(`name=$${count}`);
        count++;
    }
    if (email) {
        values.push(email.toLowerCase());
        queryVariable.push(`email=$${count}`);
        count++;
    }
    if (password) {
        const hash = await bcrypt.hash(password, 10);
        values.push(hash);
        queryVariable.push(`password=$${count}`);
        count++;
    }
    if (phone) {
        values.push(phone);
        queryVariable.push(`phone=$${count}`);
        count++;
    }
    if (role) {
        values.push(role);
        queryVariable.push(`role=$${count}`);
        count++;
    }
    if (user_id) {
        values.push(user_id);
    }

    return await pool.query(
        `UPDATE users SET ${queryVariable.join(",")} WHERE id=${
            queryVariable.length + 1
        } RETURNING *`,
        values
    );
};

const delete_user_by_id = async (userId: string) => {
    const bookingRes = await pool.query(
        `SELECT * FROM booking WHERE customer_id=$1 AND status=$2`,
        [userId, "active"]
    );
    console.log(bookingRes.rows);
    if (bookingRes.rows.length > 0) {
        throw Error("User already booked vehicle. Can't delete user");
    }
    return pool.query(`DELETE FROM user WHERE id=$1`, [userId]);
};

export const users_services = {
    get_all_users,
    update_user_by_id,
    get_user_by_id,
    delete_user_by_id,
};
