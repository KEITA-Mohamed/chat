import { cn } from "../../lib/utils";
import { Button } from "../../components/ui/button";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import React, {useState, useContext} from "react";
import {AuthContext} from "../../context";
import {Navigate} from "react-router-dom";
//import {loginResponse} from "../../types/auth.types.ts";

export default function LoginForm({className, ...props}: React.ComponentProps<"div">) {

  const [formData, setFormData] = useState({email: "", password: ""});
  const {login, user} = useContext(AuthContext);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
    console.log(formData);

    try{

       const response = await login(formData);

       console.log(response);

       if(response.success){
         setFormData({email: "", password: ""});
       }

    }catch(error){
      console.log(error);
    }

  }


  return (
      <>
        {user ? (
            <Navigate to='/' />
        ):(
            <div className={cn("flex flex-col gap-6 justify-center mx-auto", className)} {...props}>
              <Card className="bg-white">
                <CardHeader>
                  <CardTitle>Login to your account</CardTitle>
                  <CardDescription>
                    Enter your email below to login to your account
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit}>
                    <div className="flex flex-col gap-6">
                      <div className="grid gap-3">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" placeholder="m@example.com" name="email" required onChange={handleChange}/>
                      </div>
                      <div className="grid gap-3">
                        <div className="flex items-center">
                          <Label htmlFor="password">Password</Label>
                          <a
                              href="#"
                              className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                          >
                            Forgot your password?
                          </a>
                        </div>
                        <Input id="password" type="password" name="password" required onChange={handleChange}/>
                      </div>
                      <div className="flex flex-col gap-3">
                        <Button type="submit" className="w-full">
                          Login
                        </Button>
                        <Button variant="outline" className="w-full">
                          Login with Google
                        </Button>
                      </div>
                    </div>
                    <div className="mt-4 text-center text-sm">
                      Don&apos;t have an account?{" "}
                      <a href="#" className="underline underline-offset-4">Sign up</a>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>
        )}

      </>

  )
}
