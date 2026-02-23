import { useMutation } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { api } from "../lib/api";

export const Route = createFileRoute("/login")({
	component: LoginPage,
});

function LoginPage() {
	const navigate = useNavigate();
	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");

	// Setup login mutation using TanStack Query
	const loginMutation = useMutation({
		mutationFn: async () => {
			const response = await api.post("/login", { username, password });
			return response.data;
		},
		onSuccess: (data) => {
			if (data.success && data.data?.token) {
				// Save token to localStorage for the Axios interceptor
				localStorage.setItem("jwt_token", data.data.token);
				toast.success("Login successful!");
				// Redirect to the dashboard
				navigate({ to: "/" });
			} else {
				toast.error(data.message || "Invalid credentials");
			}
		},
		onError: (error: any) => {
			const msg = error.response?.data?.message || "Server error occurred";
			toast.error(msg);
		},
	});

	const handleSubmit = (e: React.SubmitEvent) => {
		e.preventDefault();
		if (!username || !password) {
			toast.warning("Please fill in both fields");
			return;
		}
		loginMutation.mutate();
	};

	return (
		<div className="flex h-screen w-full items-center justify-center bg-slate-100">
			<Card className="w-[400px] shadow-lg">
				<CardHeader className="space-y-1">
					<CardTitle className="text-2xl font-bold text-center">
						Remote Monitor
					</CardTitle>
					<CardDescription className="text-center">
						Enter your credentials to access the dashboard
					</CardDescription>
				</CardHeader>
				<CardContent>
					<form onSubmit={handleSubmit} className="space-y-4">
						<div className="space-y-2">
							<label
								className="text-sm font-medium leading-none"
								htmlFor="username"
							>
								Username
							</label>
							<Input
								id="username"
								placeholder="admin"
								value={username}
								onChange={(e) => setUsername(e.target.value)}
								disabled={loginMutation.isPending}
							/>
						</div>
						<div className="space-y-2">
							<label
								className="text-sm font-medium leading-none"
								htmlFor="password"
							>
								Password
							</label>
							<Input
								id="password"
								type="password"
								placeholder="••••••••"
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								disabled={loginMutation.isPending}
							/>
						</div>
						<Button
							type="submit"
							className="w-full"
							disabled={loginMutation.isPending}
						>
							{loginMutation.isPending ? "Signing in..." : "Sign In"}
						</Button>
					</form>
				</CardContent>
			</Card>
		</div>
	);
}
