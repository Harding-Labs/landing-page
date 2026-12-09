"use client";

import { createContext, useContext } from "react";
import { agentSlots, displayHost, looksLikeWebsite, type AgentSlot } from "./runModel";
import { useBlueprintDemo } from "./useBlueprintDemo";

type Demo = ReturnType<typeof useBlueprintDemo>;

export type BlueprintRun = Demo & {
  activeStep: Demo["steps"][number]["id"] | null;
  slots: AgentSlot[];
  typedHost: string | null;
  drawingHost: string;
  checked: boolean;
};

const BlueprintContext = createContext<BlueprintRun | null>(null);

export function useBlueprintRun(): BlueprintRun {
  const run = useContext(BlueprintContext);
  if (!run) throw new Error("useBlueprintRun must be used inside BlueprintProvider");
  return run;
}

export default function BlueprintProvider({ children }: { children: React.ReactNode }) {
  const demo = useBlueprintDemo();
  const design = demo.steps.find((step) => step.id === "design");
  const activeStep = demo.steps.find((step) => step.status === "active")?.id ?? null;
  const liveAgents = design?.details ?? [];
  const finished = demo.blueprint?.blueprint.agents.map((agent) => agent.name) ?? [];
  const agents = demo.busy ? liveAgents : finished;
  const teamComplete = demo.busy
    ? design !== undefined && design.status !== "pending" && design.status !== "active"
    : finished.length > 0;
  const typedHost = looksLikeWebsite(demo.url) ? displayHost(demo.url) : null;

  const run: BlueprintRun = {
    ...demo,
    activeStep,
    slots: agentSlots(agents, {
      showNames: demo.busy || finished.length > 0,
      designing: activeStep === "design",
      teamComplete,
    }),
    typedHost,
    drawingHost: demo.busy ? demo.host : (demo.blueprint?.source.host ?? typedHost ?? ""),
    checked: demo.phase === "ready" && demo.blueprint !== null,
  };

  return <BlueprintContext.Provider value={run}>{children}</BlueprintContext.Provider>;
}
