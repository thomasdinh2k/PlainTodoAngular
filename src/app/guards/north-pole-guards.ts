import { CanActivateFn, CanDeactivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { Badge, NorthPoleService } from '../service/north-pole.service';
import { WriteLetter } from '../pages/north-pole/rooms/write-letter';

export const northPoleGuardFactoryFn = (
  allowedBadges: Badge[],
  fallbackTo?: any[],
): CanActivateFn => {
  return () => {
    const service = inject(NorthPoleService);
    const router = inject(Router);

    if (!allowedBadges.includes(service.badge())) {
      if (!fallbackTo) {
        return false;
      }
      return router.createUrlTree(fallbackTo);
    }

    return true;
  };
};

export const unsavedChangesGuard: CanDeactivateFn<WriteLetter> = (
  component,
) => {
  return component.hasUnsavedChanges()
    ? confirm('You have unsaved changes. Are you sure you want to leave?')
    : true;
}
