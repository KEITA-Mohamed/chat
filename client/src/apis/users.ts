import {CreateUserInput, CreateUserResponse} from "../types/user.types.ts";
const API_USERS = "/api/users";

export async function fetchUser(id : string) {

    try{

        const response = await fetch(`${API_USERS}/${id}`, {
            method: "GET",
        });

        const user = await response.json();
        if(response.ok) {
            return user
        }else{
            throw new Error("Erreur lors de la recuperation de l'utilisateur")
        }


    }catch(error){
        console.log("Error", error);
    }
}
export async function fetchUsers() {

    try{
        const response = await fetch(`${API_USERS}`, {
            method: "GET"
        });

        const  users = await response.json();

        if(response.ok){
            return users;
        }else{
            throw new Error("Erreur lors de la recuperation des utilisateurs")
        }

    }catch(error){
        console.error("error", error);
    }
}
export async function createUser(newUser: CreateUserInput): Promise<CreateUserResponse> {
    const response = await fetch(`${API_USERS}/signup`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(newUser),
    });
    const body = await response.json();
    if (response.ok) {
        return body;
    } else {
        if (body) {
            throw body;
        } else {
            throw new Error("Error api createUser");
        }
    }
}