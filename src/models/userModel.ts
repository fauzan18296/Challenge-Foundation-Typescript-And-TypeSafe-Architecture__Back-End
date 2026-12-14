import { db } from "../config/database.js"
import type { FormDbUser as formDb, CreateUser as inputUser } from "../types/formInputTypes.js"

// Omit<FormInputUser, "id"> -> Body parameter untuk membuat data baru (tanpa id)
export const insertUserModel = (body: inputUser):formDb => { 
    const query = db.prepare<inputUser, formDb>(`INSERT INTO user_account(nama, usia, email, role) VALUES(@nama, @usia, @email, @role)
    RETURNING id_user, nama, usia, email, role`);
    const createUser = query.get({
        nama: body.nama,
        usia: body.usia,
        email: body.email,
        role: body.role
    })
    if (createUser === undefined) {
        throw new Error("yang anda input bukanlah sebuah user!")
    }
    return createUser
}