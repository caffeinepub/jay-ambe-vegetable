import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Vegetable {
    id: bigint;
    name: string;
    unit: Unit;
    priceInINR: bigint;
    available: boolean;
    imageEmoji: string;
    category: Category;
}
export enum Category {
    others = "others",
    leafy = "leafy",
    fruits = "fruits",
    roots = "roots"
}
export enum Unit {
    kg = "kg",
    bunch = "bunch",
    piece = "piece"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addVegetable(name: string, priceInINR: bigint, unit: Unit, category: Category, imageEmoji: string): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteVegetable(id: bigint): Promise<void>;
    getAllVegetables(): Promise<Array<Vegetable>>;
    getCallerUserRole(): Promise<UserRole>;
    getVegetableById(id: bigint): Promise<Vegetable | null>;
    getVegetablesByCategory(category: Category): Promise<Array<Vegetable>>;
    isCallerAdmin(): Promise<boolean>;
    toggleAvailability(id: bigint): Promise<void>;
    updateVegetable(id: bigint, name: string, priceInINR: bigint, unit: Unit, category: Category, available: boolean, imageEmoji: string): Promise<void>;
}
