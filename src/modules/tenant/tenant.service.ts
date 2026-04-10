import { TenantRepository } from './tenant.repository.js';
import { ConflictError } from '../../common/errors/AppError.js';
import { type PaginationParams, buildPaginationMeta } from '../../common/utils/pagination.js';

export const TenantService = {
  async listTenants(pagination: PaginationParams, search?: string) {
    const { tenants, total } = await TenantRepository.findAll(pagination, search);
    return { tenants, meta: buildPaginationMeta(total, pagination) };
  },

  async createTenant(data: { name: string; plan?: string }) {
    const slug = data.name
      .toLowerCase()
      .trim()
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9-]/g, '');

    const existing = await TenantRepository.findBySlug(slug);
    if (existing) throw new ConflictError('A tenant with that name already exists');

    return TenantRepository.create({ name: data.name, slug, plan: data.plan as ITenantPlan });
  },

  async getTotalCount(): Promise<number> {
    return TenantRepository.count();
  },
};

type ITenantPlan = 'free' | 'pro' | 'enterprise';
