
import { loginResponse } from "../types/auth.types.ts";

const API_AUTH = "/api/auth";

export async function login({email, password}: { email: string; password: string }) :Promise<loginResponse> {
    const response = await fetch(`${API_AUTH}/login`, {
        method: 'POST',
        headers:{
            "Content-Type": "application/json",
        },
        body: JSON.stringify({email, password}),
        credentials: "include"
    });

    const body = await response.json();

    if(response.ok){
        console.log('connexion reussie');
        return body as loginResponse;

    }else{
        console.error('connexion failed')
        if (body) {
            throw body;
        } else {
            throw new Error("Oops une erreur est survenue");
        }
    }
}

export async function signout(): Promise<void>{
    try{

        const response = await fetch(`${API_AUTH}/signout`, {
            method: "DELETE",
        });

        if(response.ok){
            console.log(response);
        }else{
            console.log("deconnexion ko");
        }

    }catch(e){
        console.error(e);
    }




}