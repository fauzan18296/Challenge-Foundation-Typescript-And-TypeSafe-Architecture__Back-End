import type { Request, Response } from "express"
import { insertUserModel } from "../models/userModel.ts"

const insertDataUser = async (req:Request, res:Response): Promise<void | Response> => {
    const bodyRequest  = req.body
    if (!bodyRequest.nama || !bodyRequest.email || !bodyRequest.usia || !bodyRequest.role) {
        return res.status(400).json({
            message: "Data yang anda masukan salah",
            data: null
        })
    }
    try {
    await insertUserModel(bodyRequest)
    console.log(`Data Berhasil Tersimpan: ${JSON.stringify(bodyRequest, null, 2)}`)

    res.status(201).json(
        {
            message: "Berhasil membuat data user baru!",
            users: bodyRequest
        }
    )} catch(err) {
        console.error(`Gagal menambahkan data: ${err}`)
        res.status(500).json({
        message: console.error(`Data tidak berhasil di buat: ${err}`),
        data: null
        })
    }
}

export { insertDataUser }