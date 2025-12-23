import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { RoleService } from '../services/role.service';

export const adminGuard: CanActivateFn = async (route, state) => {
  const roleService = inject(RoleService);
  const router = inject(Router);

  const role = await roleService.loadUserRole();
  
  if (role === 'admin') {
    return true;
  }

  alert('Access denied. Admin only.');
  router.navigate(['/home']);
  return false;
};
