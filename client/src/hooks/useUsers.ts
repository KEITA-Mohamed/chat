import {fetchUsers, fetchUser} from "../apis/users.ts";
import {useState, useEffect} from "react";

interface User {
    _id: string
    username: string
    email: string
    avatarUrl: string
    status: string
    createdAt: string
    updatedAt: string
    following: any[]
    __v: number
}

export const useFetchUser = (id?: string) => {

    const  [user, setUser] = useState<User | null>(null);

    useEffect(() => {

        if(!id) return;

        const getUser = async () => {
            const userData = await fetchUser(id);
            setUser(userData);
        }

        getUser();

    }, [id])

    return {user, setUser}

}
export const  useFetchUsers = () => {

    const [users, setUsers] = useState<User[]>([])

    useEffect(() => {
        const getUsers = async ()=>{

          const usersData =  await fetchUsers();
          setUsers(usersData);
        }

        getUsers();

    }, [])

    return {users, setUsers};
}