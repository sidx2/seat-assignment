import { AbstractControl, FormArray, ValidationErrors, ValidatorFn } from '@angular/forms';

export function minOneAdminValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const formArray = control as FormArray;
    
    const seatAssignmentArray = formArray.getRawValue();

    const hasAdmin = seatAssignmentArray.some((seat: any) => seat?.role === 'admin');

    return hasAdmin ? null : { requireAdmin: true };
  };
}