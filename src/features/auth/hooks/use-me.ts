import { useQuery } from "@tanstack/react-query";
import { getMe } from "../api/get-me";

export function useMe(){
    const userProfile = useQuery({
        queryKey:["me"],
        queryFn:getMe
    })
    return userProfile
}