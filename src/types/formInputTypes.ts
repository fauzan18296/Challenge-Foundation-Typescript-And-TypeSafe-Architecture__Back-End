// Enum for user roles
export enum UserRole {
    ADMIN = 'admin',
    USER = 'user',
    GUEST = 'guest',
}

export interface CreateUser {
    nama: string;
    usia: number;
    email: string;
    role: UserRole;
}

// Interface for form input types of a user
export interface FormDbUser {
    id_user: number,
    nama: string;
    usia: number;
    email: string;
    role: UserRole;
}