import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import config from "../../config";

const auth = (...roles: string[]) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            const token = req.headers.authorization!.split(" ").pop() as string;
            if (!token)
                res.status(500).json({ message: "You are not allowed!" });
            const decoded = jwt.verify(
                token,
                config.SECRET as string
            ) as JwtPayload;
            req.user = decoded;
            if (roles.length && !roles.includes(decoded.role)) {
                return res.status(500).json({
                    error: "unauthorized!!!",
                });
            }
            next();
        } catch (error: any) {
            res.status(500).json({
                success: false,
                message: error.message,
            });
        }
    };
};

export default auth;
