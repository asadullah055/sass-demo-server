import { TenantModel, type ITenant } from './tenant.model.js';
import { type PaginationParams, getSkip } from '../../common/utils/pagination.js';

export const TenantRepository = {
  async findAll(
    pagination: PaginationParams,
    search?: string,
  ): Promise<{ tenants: ITenant[]; total: number }> {
    const filter: Record<string, unknown> = {};
    if (search) filter.name = { $regex: search, $options: 'i' };

    const [tenants, total] = await Promise.all([
      TenantModel.find(filter)
        .sort({ createdAt: -1 })
        .skip(getSkip(pagination))
        .limit(pagination.limit)
        .lean(),
      TenantModel.countDocuments(filter),
    ]);
    return { tenants: tenants as ITenant[], total };
  },

  async findById(id: string): Promise<ITenant | null> {
    return TenantModel.findById(id).lean() as Promise<ITenant | null>;
  },

  async findBySlug(slug: string): Promise<ITenant | null> {
    return TenantModel.findOne({ slug }).lean() as Promise<ITenant | null>;
  },

  async create(data: Partial<ITenant>): Promise<ITenant> {
    const doc = new TenantModel(data);
    return doc.save();
  },

  async count(): Promise<number> {
    return TenantModel.countDocuments();
  },
};
