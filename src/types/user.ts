export interface UserCompany {
    department: string;
    name: string;
    title: string;
}

export interface UserAddress {
    address: string;
    city: string;
    state: string;
    country: string;
}

export interface User {
    id: number;
    firstName: string;
    lastName: string;
    age: number;
    email: string;
    phone: string;
    image: string;
    university: string;
    address: UserAddress;
    company: UserCompany;
}

export interface UsersResponse {
    users: User[];
    total: number;
    skip: number;
    limit: number;
}