import type { Request, Response } from 'express';
import { asyncHandler } from '../../common/utils/asyncHandler.js';
import { sendSuccess, sendCreated } from '../../common/utils/apiResponse.js';
import { TenantService } from './tenant.service.js';
import { toTenantDto } from './tenant.dto.js';
import { parsePagination } from '../../common/utils/pagination.js';

export const TenantController = {
  listTenants: asyncHandler(async (req: Request, res: Response) => {
    const pagination = parsePagination(req.query);
    const search = req.query.search as string | undefined;
    const { tenants, meta } = await TenantService.listTenants(pagination, search);
    sendSuccess({ res, data: tenants.map(toTenantDto), meta });
  }),

  createTenant: asyncHandler(async (req: Request, res: Response) => {
    const tenant = await TenantService.createTenant(req.body);
    sendCreated({ res, data: toTenantDto(tenant) });
  }),
};
