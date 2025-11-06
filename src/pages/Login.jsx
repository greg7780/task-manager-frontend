import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input"
import { LogIn, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const { handleLogin, handleCheckAuth } = useContext(AuthContext);
    const [form, setForm] = useState({ username: "", password: "" });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const onSubmit = async (e) => {
        setLoading(true);
        e.preventDefault();
        try {
            await handleLogin(form);
        } catch (msg) {
            toast.error(msg);
            setLoading(false);
        }
    }

    useEffect(() => {
        const verify = async () => {
            const ok = await handleCheckAuth();
            if (ok) navigate("/");
        };
        verify();
    }, [handleCheckAuth, navigate]);

    return (
        <div className="flex justify-center items-center h-screen">
            <div className="p-10 bg-gray-100 rounded-lg flex flex-col items-center w-1/3">
                <div className="rounded-xl bg-gray-300 p-3 mb-2">
                    <LogIn size={22}></LogIn>
                </div>
                <p className="mb-10 text-xl font-semibold tracking-wider">SIGN IN</p>
                <form onSubmit={onSubmit} className="w-full">
                    <Input
                        className="mb-3"
                        placeholder="Username"
                        value={form.username}
                        onChange={(e) => setForm({ ...form, username: e.target.value })}
                    />
                    <Input
                        className="mb-3"
                        placeholder="Password"
                        type="password" value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                    />
                    <Button
                        className="w-full font-bold tracking-wider hover:cursor-pointer"
                        type="submit"
                        disabled={loading}
                    >
                        {
                            loading
                                ? <Loader2 className="animate-spin" />
                                : "submit"
                        }
                    </Button>
                </form >
            </div>
        </div>
    )
};

export default Login;