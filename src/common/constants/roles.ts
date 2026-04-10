export const ROLES = {
  SUPER_ADMIN: "super-admin",
  ADMIN: "admin",
  USER: "user",
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];

export const PERMISSIONS = {
  USERS_READ: "users.read",
  USERS_CREATE: "users.create",
  USERS_UPDATE: "users.update",
  ADMINS_READ: "admins.read",
  ANALYTICS_READ: "analytics.read",
  SYSTEM_MANAGE: "system.manage",
  BILLING_READ: "billing.read",
  TEAM_MANAGE: "team.manage",
  TASKS_READ: "tasks.read",
  TASKS_UPDATE: "tasks.update",
  TENANTS_READ: "tenants.read",
} as const;

export type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

/** Default permissions granted to each role. Per-user overrides stack on top. */
export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  "super-admin": [
    "users.read",
    "users.create",
    "users.update",
    "admins.read",
    "analytics.read",
    "system.manage",
    "billing.read",
    "team.manage",
    "tasks.read",
    "tasks.update",
    "tenants.read",
  ],
  admin: [
    "users.read",
    "users.create",
    "users.update",
    "analytics.read",
    "team.manage",
    "tasks.read",
    "tasks.update",
  ],
  user: ["tasks.read", "tasks.update"],
};
