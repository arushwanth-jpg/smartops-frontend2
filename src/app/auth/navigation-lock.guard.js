import { inject } from '@angular/core';
import { NavigationLockService } from '../services/navigation-lock.service';
export const navigationLockCanActivateChild = () => {
    return !inject(NavigationLockService).isLocked;
};
