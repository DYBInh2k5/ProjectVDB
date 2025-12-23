import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";

export function mustMatch(controlName: string, matchingControlName: string): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const sourceCtrl = control.get(controlName);
    const matchingCtrl = control.get(matchingControlName);

    if (matchingCtrl?.errors && !matchingCtrl.errors['mustMatch']) {
      // Bỏ qua nếu control kia đã có lỗi khác
      return null;
    }

    // Set lỗi trên matching control nếu validation thất bại
    if (sourceCtrl?.value !== matchingCtrl?.value) {
      matchingCtrl?.setErrors({ mustMatch: true });
      return { mustMatch: true };
    } else {
      matchingCtrl?.setErrors(null);
      return null;
    }
  };
}