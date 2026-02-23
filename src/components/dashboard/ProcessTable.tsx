import { TerminalSquare, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import type { Agent, Process } from "@/types";

interface ProcessTableProps {
	selectedAgent?: Agent;
	processes: Process[];
	isLoading: boolean;
	isKilling: boolean;
	onKillProcess: (pid: number, name: string) => void;
}

export function ProcessTable({
	selectedAgent,
	processes,
	isLoading,
	isKilling,
	onKillProcess,
}: ProcessTableProps) {
	return (
		<div className="flex-1 flex flex-col overflow-hidden bg-slate-50">
			<header className="h-14 border-b bg-white flex items-center px-6 shadow-sm z-10">
				{selectedAgent ? (
					<div className="flex items-center gap-2">
						<TerminalSquare className="h-4 w-4 text-slate-500" />
						<h1 className="text-sm font-medium text-slate-700">
							Processes for Agent:{" "}
							<span className="font-bold">{selectedAgent.hostname}</span>
						</h1>
					</div>
				) : (
					<h1 className="text-sm text-slate-500">
						Select an agent to view processes
					</h1>
				)}
			</header>

			<main className="flex-1 overflow-auto p-6">
				{!selectedAgent ? (
					<div className="h-full flex items-center justify-center text-slate-400">
						No agent selected
					</div>
				) : isLoading ? (
					<div className="flex flex-col items-center justify-center h-64 gap-4">
						<div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
						<p className="text-sm text-slate-500 animate-pulse">
							Loading process telemetry...
						</p>
					</div>
				) : (
					<div className="rounded-md border bg-white shadow-sm overflow-hidden">
						<Table>
							<TableHeader>
								<TableRow className="bg-slate-50 hover:bg-slate-50">
									<TableHead className="w-[100px]">PID</TableHead>
									<TableHead>Process Name</TableHead>
									<TableHead className="text-right w-[100px]">
										CPU (%)
									</TableHead>
									<TableHead className="text-right w-[100px]">
										Memory (%)
									</TableHead>
									<TableHead className="text-right w-[100px]">
										Actions
									</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{processes.length === 0 ? (
									<TableRow>
										<TableCell
											colSpan={5}
											className="h-24 text-center text-slate-500"
										>
											No process data available.
										</TableCell>
									</TableRow>
								) : (
									processes.map((proc) => (
										<TableRow
											key={proc.pid}
											className="group transition-colors"
										>
											<TableCell className="font-medium text-slate-600">
												{proc.pid}
											</TableCell>
											<TableCell className="font-semibold text-slate-800">
												{proc.name}
											</TableCell>
											<TableCell className="text-right font-mono text-sm">
												<span
													className={
														proc.cpu > 50
															? "text-red-500 font-bold"
															: "text-slate-600"
													}
												>
													{proc.cpu.toFixed(1)}
												</span>
											</TableCell>
											<TableCell className="text-right font-mono text-sm">
												<span
													className={
														proc.memory > 50
															? "text-orange-500 font-bold"
															: "text-slate-600"
													}
												>
													{proc.memory.toFixed(1)}
												</span>
											</TableCell>
											<TableCell className="text-right">
												<Button
													variant="destructive"
													size="sm"
													className="opacity-0 group-hover:opacity-100 transition-opacity h-7 text-xs"
													onClick={() => {
														if (
															confirm(
																`Are you sure you want to kill process ${proc.name} (PID: ${proc.pid})?`,
															)
														) {
															onKillProcess(proc.pid, proc.name);
														}
													}}
													disabled={isKilling}
												>
													<Trash2 className="h-3 w-3 mr-1" />
													Kill
												</Button>
											</TableCell>
										</TableRow>
									))
								)}
							</TableBody>
						</Table>
					</div>
				)}
			</main>
		</div>
	);
}
