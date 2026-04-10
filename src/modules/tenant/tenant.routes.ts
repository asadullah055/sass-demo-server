import { Router } from 'express';
import { TenantController } from './tenant.controller.js';
import { requireAuth, allowRoles } from '../../common/middleware/auth.middleware.js';
import { validate } from '../../common/middleware/validate.middleware.js';
import { createTenantSchema } from './tenant.validation.js';
import { ROLES } from '../../common/constants/roles.js';

const router = Router();

// GET /api/tenants — super-admin only
router.get('/', requireAuth(), allowRoles(ROLES.SUPER_ADMIN), TenantController.listTenants);

// POST /api/tenants — super-admin only
router.post(
  '/',
  requireAuth(),
  allowRoles(ROLES.SUPER_ADMIN),
  validate(createTenantSchema),
  TenantController.createTenant,
);

export { router as tenantsRouter };
