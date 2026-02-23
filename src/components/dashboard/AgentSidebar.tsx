import { Activity, LogOut, Server } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Agent } from "@/types";

interface AgentSidebarProps {
	agents: Agent[];
	isLoading: boolean;
	selectedAgentId: string | null;
	onSelectAgent: (id: string) => void;
	onLogout: () => void;
}

export function AgentSidebar({
	agents,
	isLoading,
	selectedAgentId,
	onSelectAgent,
	onLogout,
}: AgentSidebarProps) {
	return (
		<div className="w-full md:w-64 border-r bg-white flex flex-col shadow-sm">
			<div className="p-4 border-b flex items-center justify-between">
				<div className="flex items-center gap-2 font-bold text-lg text-slate-800">
					<Activity className="h-5 w-5 text-blue-600" />
					Monitor
				</div>
				<Button variant="ghost" size="icon" onClick={onLogout} title="Logout">
					<LogOut className="h-4 w-4 text-slate-500 hover:text-red-500" />
				</Button>
			</div>

			<div className="flex-1 overflow-y-auto p-4 space-y-2">
				<h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
					Connected Servers
				</h2>

				{isLoading ? (
					<p className="text-sm text-slate-500 animate-pulse">
						Scanning network...
					</p>
				) : agents.length === 0 ? (
					<p className="text-sm text-slate-500">No active agents found.</p>
				) : (
					agents.map((agent) => (
						<button
							type="button"
							key={agent.id}
							onClick={() => onSelectAgent(agent.id)}
							className={`w-full flex flex-col items-start gap-1 p-3 rounded-lg border text-left transition-colors ${
								selectedAgentId === agent.id
									? "bg-blue-50 border-blue-200 shadow-sm"
									: "bg-white hover:bg-slate-50 border-slate-200"
							}`}
						>
							<div className="flex items-center gap-2 w-full">
								<Server
									className={`h-4 w-4 ${selectedAgentId === agent.id ? "text-blue-600" : "text-slate-400"}`}
								/>
								<span className="font-medium text-sm text-slate-700 truncate">
									{agent.hostname}
								</span>
							</div>
							<div className="flex items-center justify-between w-full mt-1">
								<Badge variant="outline" className="text-[10px] h-4">
									{agent.os}
								</Badge>
								<span className="text-[10px] text-green-600 flex items-center gap-1">
									<span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>{" "}
									Online
								</span>
							</div>
						</button>
					))
				)}
			</div>
		</div>
	);
}
