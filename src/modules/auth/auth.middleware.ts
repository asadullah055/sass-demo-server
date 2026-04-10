// Module-specific auth middleware re-exports common auth guards for convenience.
export {
  requireAuth,
  allowRoles,
  allowPermissions,
  allowTenantAccess,
} from '../../common/middleware/auth.middleware.js';
