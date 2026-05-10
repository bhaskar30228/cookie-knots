import Crypto  from "crypto"

export function generateRefreshToken(){
    return Crypto.randomBytes(40).toString();
}

export function hashToken(token:string){
    return Crypto.createHash("sha256").update(token).digest("hex")
}