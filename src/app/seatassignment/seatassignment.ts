import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormArray, FormControl, FormGroup, FormsModule, ReactiveFormsModule, AbstractControl, ValidationErrors, AsyncValidatorFn, Validators } from '@angular/forms';
import { minOneAdminValidator } from '../validators/minOneAdmin';
import { ValidateEmail } from '../validators/validateEmail';


@Component({
  selector: 'app-seatassignment',
  imports: [ReactiveFormsModule, FormsModule, JsonPipe],
  templateUrl: './seatassignment.html',
  styleUrl: './seatassignment.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Seatassignment {

  seatsFormArraySignal = signal<any[]>  ([]);


  seatForm: FormGroup = new FormGroup({
    email: new FormControl(null, [Validators.email, Validators.required], [ValidateEmail()]),
    role: new FormControl("member"),
  })

  seatsFormArray = new FormArray<FormGroup>([], {validators: [minOneAdminValidator()]});

  addSeat() {
    this.seatForm.updateValueAndValidity();
    if (!this.seatForm.valid) {
      let errMsg = "";
      if (this.seatForm.get("email")?.hasError('emailTaken')) {
        errMsg += "Email is already taken\n";
      }
      if (this.seatForm.get("email")?.errors?.["email"]) {
        errMsg += "Email is not valid!\n"
      }
      if (this.seatForm.get("email")?.errors?.["required"]) {
        errMsg += "Email is required.";
      }

      alert(errMsg);
      return;
    }
    this.seatsFormArray.push(new FormGroup({
      email: new FormControl(this.seatForm.get("email")?.value)!,
      role: new FormControl(this.seatForm.get("role")?.value)!,
    }))

    const rawValue = this.seatsFormArray.getRawValue();

    this.seatsFormArraySignal.set(rawValue);

    this.seatForm.reset({role: "member"});

    // 
    // 
    // debugger
  }

  deleteRow(index: number) {
    if (confirm("Are you sure want to delete ?"))
      this.seatsFormArray.removeAt(index);
  }

  onSubmit() {
    const seatAssignmentArrayValue = this.seatsFormArray.getRawValue();

    if (!this.seatsFormArray.valid) {
      let errMsg = "";
      if (this.seatsFormArray.errors?.["requireAdmin"]) {
        errMsg += "Atleast 1 admin is required"
      }

      alert(errMsg)
      return;
    }

    alert("Saved");
  }
}
