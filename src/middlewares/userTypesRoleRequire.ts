import type { Request, Response, NextFunction } from "express";
import  { UserRole } from "../types/formInputTypes.ts";

// Type-Guards Untuk User Role
export const typeRequireUserRole = ( req:Request, res:Response, next:NextFunction  ) => {
    // 1. Anggap req.body sebagai 'unknown' (belum diketahui bentuknya)
    const userRole:unknown = req.body;
    
  // 2. Tahap 1: Pastikan body benar-benar sebuah object (bukan null, string, array, dll)
    if (typeof userRole !== 'object' || userRole === null || Array.isArray(userRole)) {
    return res.status(400).json({
      message: 'Format request body harus berupa JSON object.',
    });
  }

  // 3. Tahap 2: Pastikan properti 'role' ada di dalam object dan bertipe string
  if(!('role' in userRole) || typeof userRole.role != "string") {
    return res.status(400).json({
        message: 'Properti "role" wajib diisi dan harus berupa teks.',
    });
  } 

  // 4. Tahap 3: Pastikan nilai 'role' sesuai dengan daftar yang ada di Enum UserRole
  const validRoles = Object.values(UserRole) as string[];
  if(!validRoles.includes(userRole.role)) {
    return res.status(400).json({
      message: `Role '${userRole.role}' tidak dikenali. Gunakan: ${validRoles.join(', ')}.`,
    });
  }

  // 5. Tahap 4: Cek apakah role-nya adalah ADMIN
    if (userRole.role === UserRole.ADMIN || userRole.role === UserRole.GUEST || userRole.role === UserRole.USER) {
        return next() // Aman dan valid, lanjut ke controller!
    }

    // Jika role valid (misal 'USER'), tapi bukan ADMIN
    return res.status(403).json({
    message: `Akses ditolak. Role '${userRole.role}' tidak memiliki izin (Admin/User/Guest).`,
  });
}