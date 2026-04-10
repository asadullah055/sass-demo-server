import { Router } from 'express';
import { UsersController } from './users.controller.js';
import {
  requireAuth,
  allowPermissions,
  allowRoles,
  allowTenantAccess,
} from '../../common/middleware/auth.middleware.js';
import { validate } from '../../common/middleware/validate.middleware.js';
import {
  updateStatusSchema,
  createAdminSchema,
  updateAdminSchema,
} from './users.validation.js';

const router = Router();

// ── Users ────────────────────────────────────────────────────────────────────

// GET /api/users
router.get(
  '/users',
  requireAuth(),
  allowPermissions('users.read'),
  allowTenantAccess(),
  UsersController.listUsers,
);

// GET /api/users/:id — super-admin + admin
router.get(
  '/users/:id',
  requireAuth(),
  allowPermissions('users.read'),
  UsersController.getUserById,
);

// PATCH /api/users/:id/status — super-admin + admin
router.patch(
  '/users/:id/status',
  requireAuth(),
  allowPermissions('users.update'),
  validate(updateStatusSchema),
  UsersController.updateUserStatus,
);

// ── Admins ───────────────────────────────────────────────────────────────────

// GET /api/admin
router.get(
  '/admin',
  requireAuth(),
  allowPermissions('admins.read'),
  UsersController.listAdmins,
);

// POST /api/admin — create admin (super-admin only)
router.post(
  '/admin',
  requireAuth(),
  allowRoles('super-admin'),
  validate(createAdminSchema),
  UsersController.createAdmin,
);

// PATCH /api/admin/:id — update admin (super-admin only)
router.patch(
  '/admin/:id',
  requireAuth(),
  allowRoles('super-admin'),
  validate(updateAdminSchema),
  UsersController.updateAdmin,
);

// DELETE /api/admin/:id — delete admin (super-admin only)
router.delete(
  '/admin/:id',
  requireAuth(),
  allowRoles('super-admin'),
  UsersController.deleteAdmin,
);

// ── Analytics ────────────────────────────────────────────────────────────────

// GET /api/analytics
router.get(
  '/analytics',
  requireAuth(),
  allowPermissions('analytics.read'),
  UsersController.getAnalytics,
);

// ── Stats (dashboard) ────────────────────────────────────────────────────────

// GET /api/stats
router.get('/stats', requireAuth(), UsersController.getDashboardStats);

export { router as usersRouter };
