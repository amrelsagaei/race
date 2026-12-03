import type { StrategyEnum } from "shared";

import type { FrontendSDK } from "@/types";

export const SESSION_KIND_PIPELINE = "HTTP_PIPELINE";
export const POLL_INTERVAL_MS = 200;
export const DEFAULT_TIMEOUT_MS = 30000;
export const TRANSFORM_TIMEOUT_MS = 5000;
const TRANSFORM_PER_REQUEST_MS = 250;

export function transformBudgetMs(count: number): number {
  return TRANSFORM_TIMEOUT_MS + count * TRANSFORM_PER_REQUEST_MS;
}
export const SESSION_CLEANUP_RETRY_MS = 1000;
export const SESSION_CLEANUP_ATTEMPTS = 8;

type SessionVariables = Parameters<
  FrontendSDK["graphql"]["createReplayPipelineHttpSession"]
>[0];
type SessionSettings = SessionVariables["input"]["settings"];

const STRATEGY_SETTINGS: Record<StrategyEnum, SessionSettings> = {
  LastByteSynchronization: {
    strategy: {
      lastByteSynchronization: { failureBehavior: "ABORT_ON_PARTIAL" },
    },
  },
  SinglePacketAttack: {
    strategy: {
      singlePacketAttack: {
        convertToHttp2: true,
        failureBehavior: "ABORT_ON_PARTIAL",
      },
    },
  },
  Sequential: { strategy: { sequential: { abortOnFailure: false } } },
};

export function pipelineSettings(strategy: StrategyEnum): SessionSettings {
  return STRATEGY_SETTINGS[strategy];
}
