import type { IUser } from './users.model.js';
import { ROLE_PERMISSIONS, type Role } from '../../common/constants/roles.js';

export interface UserProfileDto {
  id: string;
  email: string;
  name: string;
  role: string;
  permissions: string[];
  effectivePermissions: string[];
  tenantId?: string;
  status: string;
  avatarUrl?: string;
  createdAt: string;
}

export function toUserProfileDto(user: IUser): UserProfileDto {
  const rolePerms = ROLE_PERMISSIONS[user.role as Role] ?? [];
  const effective = Array.from(new Set([...rolePerms, ...(user.permissions ?? [])]));

  return {
    id: user._id.toString(),
    email: user.email,
    name: user.name,
    role: user.role,
    permissions: user.permissions ?? [],
    effectivePermissions: effective,
    tenantId: user.tenantId?.toString(),
    status: user.status,
    avatarUrl: user.avatarUrl,
    createdAt: user.createdAt.toISOString(),
  };
}
