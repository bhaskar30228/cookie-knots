import { useQuery } from "@tanstack/react-query";
import { getUserInfo } from "./api";

export function useUsers(userId:string){
    return useQuery({
        queryKey:["user-info",userId],
        queryFn:()=>getUserInfo(userId)
    })
}