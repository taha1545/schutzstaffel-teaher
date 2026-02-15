"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Particles } from "@/components/ui/particles";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LoaderCircle } from "lucide-react";
import { signupTeacher } from "@/services/authService";
import Logo from "@/components/logo";

export function SignupPage() {
    //
    const router = useRouter();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [checking, setChecking] = useState(true);
    const [error, setError] = useState("");
    const [isVerifying, setIsVerifying] = useState(false);
    //
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            router.push("/dashboard");
        } else {
            setChecking(false);
        }
    }, [router]);
    //
    const handleSubmit = async (e) => {
        //
        e.preventDefault();
        setLoading(true);
        setError("");
        //
        try {
            // fetch logic
            const data = await signupTeacher({ name, email, password });
            if (!data.token) {
                setError(data.message || "Signup failed");
                setLoading(false);
                return;
            }
            // 
            if (data.teacher.isVerified === false) {
                setIsVerifying(true);
                return;
            }
            // 
            if (data.token) {
                localStorage.setItem("token", data.token);
                router.push("/dashboard");
            }
        } catch (err) {
            setError("Something went wrong. Please try again.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (checking) {
        return (
            <div className="relative w-full md:h-screen md:overflow-hidden flex items-center justify-center">
                <LoaderCircle className="animate-spin" size={40} />
            </div>
        );
    }

    if (isVerifying) {
        return (
            <div className="relative w-full md:h-screen md:overflow-hidden">
                <Particles className="absolute inset-0" color="#666666" ease={20} quantity={120} />
                <div className="relative mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-8">
                    <div className="mx-auto space-y-6 sm:w-sm">
                        <Logo  size={45} />
                        <div className="flex flex-col space-y-2">
                            <h1 className="font-bold text-2xl tracking-wide">
                                Verification Pending
                            </h1>
                            <p className="text-base text-muted-foreground">
                                Your account is awaiting admin verification. Please check back soon.
                            </p>
                        </div>
                        <Button
                            onClick={() => {
                                setIsVerifying(false);
                                setName("");
                                setEmail("");
                                setPassword("");
                                setError("");
                            }}
                            className="w-full"
                        >
                            Back to Signup
                        </Button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="relative w-full md:h-screen md:overflow-hidden">
            <Particles className="absolute inset-0" color="#666666" ease={20} quantity={120} />
            <div className="relative mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-8">
                <div className="mx-auto space-y-6 sm:w-sm">
                    <Logo  size={45} />
                    <div className="flex flex-col space-y-1">
                        <h1 className="font-bold text-2xl tracking-wide">
                            Create Account
                        </h1>
                        <p className="text-base text-muted-foreground">
                            Sign up and wait for admin verification. Already have an account? <a href="/auth" className="text-blue-500 hover:underline">Sign in</a>
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {error && (
                            <div className="p-3 bg-red-200 border border-red-200 rounded-md text-red-700 text-sm">
                                {error}
                            </div>
                        )}

                        <div className="space-y-2">
                            <label htmlFor="name" className="text-sm font-medium">
                                Full Name
                            </label>
                            <Input
                                id="name"
                                type="text"
                                placeholder="John Doe"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                disabled={loading}
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="email" className="text-sm font-medium">
                                Email
                            </label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="your@email.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                disabled={loading}
                            />
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="password" className="text-sm font-medium">
                                Password
                            </label>
                            <Input
                                id="password"
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                disabled={loading}
                            />
                        </div>

                        <Button
                            type="submit"
                            className="w-full"
                            disabled={loading || !name || !email || !password}
                        >
                            {loading ? "Creating Account..." : "Get Started"}
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    );
}
