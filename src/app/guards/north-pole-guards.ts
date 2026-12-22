import { CanActivateFn, CanDeactivateFn, CanMatchFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { Badge, NorthPoleService } from '../service/north-pole.service';
import { WriteLetter } from '../pages/north-pole/rooms/write-letter';

export const northPoleGuardFactoryFn = (
  allowedBadges: Badge[],
  fallbackTo?: any[],
): CanActivateFn => {
  return (route, state) => {
    const service = inject(NorthPoleService);
    const router = inject(Router);

    const { url: from } = state;

    if (!allowedBadges.includes(service.badge())) {

      return router.createUrlTree(fallbackTo ?? ['/north-pole'], {
        queryParams: {
          from
        }
      });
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

export const giftGuard: CanMatchFn = () => {
  return inject(NorthPoleService).isChristmas();
}
