"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Particles } from "@/components/ui/particles";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LoaderCircle } from "lucide-react";
import { loginTeacher } from "@/services/authService";
import Logo from "@/components/logo";

export function AuthPage() {
	//
	const router = useRouter();
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [loading, setLoading] = useState(false);
	const [checking, setChecking] = useState(true);
	const [error, setError] = useState("");

	//
	useEffect(() => {
		const token = localStorage.getItem("token");
		if (token) {
			router.push("/dashboard");
		} else {
			setChecking(false);
		}
	}, [router]);

	const handleSubmit = async (e) => {
		//
		e.preventDefault();
		setLoading(true);
		setError("");
		//
		try {
			// fetch logic
			const data = await loginTeacher({ email, password });
			//
			if (!data.token) {
				setError(data.message || "Invalid email or password");
				setLoading(false);
				return;
			}
			// 
			if (data.token) {
				localStorage.setItem("token", data.token);
				router.push("/dashboard");
			}
			//
		} catch (err) {
			setError("u need to verify your email. ");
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

	return (
		<div className="relative w-full md:h-screen md:overflow-hidden">
			<Particles className="absolute inset-0" color="#666666" ease={20} quantity={120} />
			<div className="relative mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-8">
				<div className="mx-auto space-y-6 sm:w-sm">
					<Logo size={45}/>
					<div className="flex flex-col space-y-1">
						<h1 className="font-bold text-2xl tracking-wide">
							Sign In to Your Account
						</h1>
						<p className="text-base text-muted-foreground">
							Enter your credentials to access your account. New here? <a href="/auth/signup" className="text-blue-500 hover:underline">Create account</a>
						</p>
					</div>

					<form onSubmit={handleSubmit} className="space-y-4">
						{error && (
							<div className="p-3 bg-red-50 border border-red-200 rounded-md text-red-700 text-sm">
								{error}
							</div>
						)}

						<div className="space-y-2 ">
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
							disabled={loading || !email || !password}
						>
							{loading ? "Loading..." : "Get Started"}
						</Button>
					</form>
				</div>
			</div>
		</div>
	);
}
