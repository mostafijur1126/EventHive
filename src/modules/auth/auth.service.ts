import { pool } from "../../config/db.js";
import { jwtHelpers } from "../../utils/jwtHelpers.js";
import { passwordHelpers } from "../../utils/passwordHelpers.js";
import { IUser } from "./auth.interface.js";

const signUpUserIntoDB = async (payload: IUser) => {
  const { name, email, password, role } = payload;
  const hashPassword = passwordHelpers.hashPassword(password);

  const result = await pool.query(
    `INSERT INTO users (name, email,password,role) VALUES ($1, $2, $3, $4) RETURNING *`,
    [name, email, hashPassword, role],
  );
  return result.rows[0];
};

const logInUserFromDB = async (email: string, password: string) => {
  const isUserExists = await pool.query<IUser>(
    `
        SELECT * FROM users WHERE email = $1
        `,
    [email],
  );
  const user = isUserExists.rows[0];

  if (!user || !passwordHelpers.compareHash(password, user.password)) {
    const error = new Error("Invalid Email or Password");
    throw error;
  }

  const token = jwtHelpers.generateToken({
    id: user.id,
    email: user.email,
    role: user.role,
  });

  return { user, token };
};

export const authService = {
  signUpUserIntoDB,
  logInUserFromDB,
};
