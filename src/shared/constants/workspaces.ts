export const WORKSPACES = {
  CUSTOMER: "CUSTOMER",
  PROVIDER: "PROVIDER",
} as const;

export type Workspace = (typeof WORKSPACES)[keyof typeof WORKSPACES];
