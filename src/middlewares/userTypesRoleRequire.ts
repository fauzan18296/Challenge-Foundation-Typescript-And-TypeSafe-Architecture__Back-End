import type { Request, Response, NextFunction } from "express";
import  {UserRole, type CreateUser} from "../types/formInputTypes.ts";

// Type-Guards Untuk User Role
export const typeRequireUserRole = ( req:Request, res:Response, next:NextFunction  ) => {
    const userRole:CreateUser = req.body;
    
    if (!userRole || !userRole.role ) {  
    return res.status(400).json({
        message: 'Data user atau role tidak ditemukan di request body.',
    });
    }

    if (userRole.role === UserRole.ADMIN || userRole.role === UserRole.GUEST || userRole.role === UserRole.USER) {
        return next()
    }

    return res.status(403).json({
    message: `Akses ditolak. Role '${userRole.role}' tidak memiliki izin (Admin/User/Guest).`,
  });
}