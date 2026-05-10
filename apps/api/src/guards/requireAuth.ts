import { AppError } from "../errors/AppErrors";

export async function requireAuth(request:any) {
    
    if(!request.user){
        throw new AppError("Unauthorized",401);
    }
}

