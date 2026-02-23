import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { AgentSidebar } from "@/components/dashboard/AgentSidebar";
import { ProcessTable } from "@/components/dashboard/ProcessTable";
import { api } from "@/lib/api";
import type { Agent, Process } from "@/types";

export const Route = createFileRoute("/")({
	component: DashboardPage,
});

function DashboardPage() {
	const navigate = useNavigate();
	const queryClient = useQueryClient();
	const [selectedAgentId, setSelectedAgentId] = useState<string | null>(null);

	// Redirección si no hay token
	useEffect(() => {
		const token = localStorage.getItem("jwt_token");
		if (!token) {
			navigate({ to: "/login" });
		}
	}, [navigate]);

	const handleLogout = () => {
		localStorage.removeItem("jwt_token");
		navigate({ to: "/login" });
	};

	// Query de Agentes
	const { data: agents = [], isLoading: isLoadingAgents } = useQuery({
		queryKey: ["agents"],
		queryFn: async () => {
			const res = await api.get("/agents");
			return res.data.data as Agent[];
		},
		refetchInterval: 3000,
	});

	// Autoseleccionar agente
	useEffect(() => {
		if (agents.length > 0 && !selectedAgentId) {
			setSelectedAgentId(agents[0].id);
		}
	}, [agents, selectedAgentId]);

	// Query de Procesos
	const {
		data: processes = [],
		isLoading: isLoadingProcesses,
		isError: isProcessError,
	} = useQuery({
		queryKey: ["processes", selectedAgentId],
		queryFn: async () => {
			const res = await api.get(`/agents/${selectedAgentId}/processes`);
			return res.data.data as Process[];
		},
		enabled: !!selectedAgentId,
		refetchInterval: 2000,
	});

	// Detener polling de procesos si se desconecta el agente
	useEffect(() => {
		if (isProcessError) {
			setSelectedAgentId(null);
		}
	});

	// Mutación para Kill
	const killMutation = useMutation({
		mutationFn: async (pid: number) => {
			const res = await api.post(`/agents/${selectedAgentId}/kill`, {
				pid: pid.toString(),
			});
			return res.data;
		},
		onSuccess: (data) => {
			if (data.success) {
				toast.success(`Process terminated successfully`);
				queryClient.invalidateQueries({
					queryKey: ["processes", selectedAgentId],
				});
			} else {
				toast.error(data.message || "Failed to terminate process");
			}
		},
		onError: (error: any) => {
			toast.error(
				error.response?.data?.message || "Error executing kill command",
			);
		},
	});

	const selectedAgentInfo = agents.find((a) => a.id === selectedAgentId);

	return (
		<div className="flex h-screen w-full flex-col bg-slate-100 md:flex-row">
			<AgentSidebar
				agents={agents}
				isLoading={isLoadingAgents}
				selectedAgentId={selectedAgentId}
				onSelectAgent={setSelectedAgentId}
				onLogout={handleLogout}
			/>

			<ProcessTable
				selectedAgent={selectedAgentInfo}
				processes={processes}
				isLoading={isLoadingProcesses}
				isKilling={killMutation.isPending}
				onKillProcess={(pid) => killMutation.mutate(pid)}
			/>
		</div>
	);
}
