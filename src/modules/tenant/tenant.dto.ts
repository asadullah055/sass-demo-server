import type { ITenant } from './tenant.model.js';

export interface TenantDto {
  id: string;
  name: string;
  slug: string;
  status: string;
  plan: string;
  createdAt: string;
}

export function toTenantDto(tenant: ITenant): TenantDto {
  return {
    id: tenant._id.toString(),
    name: tenant.name,
    slug: tenant.slug,
    status: tenant.status,
    plan: tenant.plan,
    createdAt: tenant.createdAt.toISOString(),
  };
}
