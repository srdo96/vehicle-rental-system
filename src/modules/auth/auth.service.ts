import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import config from "../../config";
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

const signin = async (payload: Record<string, string>) => {
    const { email, password } = payload;
    const result = await pool.query(`SELECT * FROM users WHERE email=$1`, [
        email?.toLowerCase(),
    ]);
    if (result.rows.length === 0) null;

    const user = result.rows[0];
    const match = bcrypt.compare(password as string, user.password);
    if (!match) null;
    const token = jwt.sign(
        {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            phone: user.phone,
        },
        config.SECRET as string,
        { expiresIn: "5d" }
    );
    delete user.password;
    return { token, user };
};

export const authService = { signin, signup };
