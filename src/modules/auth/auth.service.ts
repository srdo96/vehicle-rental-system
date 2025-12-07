import bcrypt from "bcrypt";
import { pool } from "../../config/db";
const signup = async (payload: Record<string, string>) => {
    const { name, password, phone, role } = payload;
    const email = payload.email?.toLowerCase();
    const hash = await bcrypt.hash(password as string, 10);
    return await pool.query(
        `INSERT INTO users(name, email, password, phone, role) VALUES ($1, $2, $3, $4, $5) RETURNING *`,
        [name, email, hash, phone, role]
    );
};

const signin = async () => {};

export const authService = { signin, signup };
