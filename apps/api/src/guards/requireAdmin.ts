import { AppError } from "../errors/AppErrors";

export async function requireAdmin(request:any) {
    console.log(request.user,"userelabgalgalgag")
    if(!request.user || request.user.role !== "ADMIN"){
        throw new AppError("Forbidden: Admins only",403);
    }
}