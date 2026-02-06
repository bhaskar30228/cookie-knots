export async function getUserInfo(userId:string){
    const backendUrl=process.env.NEXT_PUBLIC_BACKEND_URL;
    const response=await fetch(`${backendUrl}/users/${userId}`)
    if(!response){
        throw new Error("Failed to fetch user")
    }
    return response.json()
}