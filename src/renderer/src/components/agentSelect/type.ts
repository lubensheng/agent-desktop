export type LLMType = {
  apiUrl: string;
  apiKey: string;
  llmName: string;
}

export type AgentType = {
  agentName: string;
  agentType: 'local' | 'remote';
  llms: LLMType[];
}