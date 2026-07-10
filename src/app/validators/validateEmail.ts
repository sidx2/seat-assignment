import { single, map, timer, catchError, Observable, switchMap } from 'rxjs';
import { BillingService } from '../services/billing-service';
import { AbstractControl, AsyncValidatorFn, ValidationErrors } from '@angular/forms';
import { inject } from '@angular/core';

export const ValidateEmail = (): AsyncValidatorFn => {
  const billingService = inject(BillingService);

  return (control: AbstractControl): Observable<ValidationErrors | null> => {
    if (!control.value) {
      return timer(0).pipe(map(() => null));
    }

    return timer(300).pipe(
      switchMap(() => billingService.isEmailAvailable(control.value)),
      map((isAvailable: boolean) => {
        return isAvailable ? null : { emailTaken: true };
      }),
      catchError(() => [null]) 
    );
  };
}
