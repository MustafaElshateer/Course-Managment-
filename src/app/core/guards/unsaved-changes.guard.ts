import { CanDeactivateFn } from '@angular/router';

import { CanComponentDeactivate } from '../../shared/models/can-deactivate.model';

export const unsavedChangesGuard: CanDeactivateFn<CanComponentDeactivate> = (component) => {
  return component.canDeactivate();
};
