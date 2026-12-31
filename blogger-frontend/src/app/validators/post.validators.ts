import { ValidatorFn } from '@angular/forms';
export const nonBlank: ValidatorFn = (control) => {
const value = control.value;
return typeof value === 'string' && value.trim().length > 0
? null : { nonBlank: true };
};
export const positiveInteger: ValidatorFn = (control) => {
const value = control.value;
return Number.isInteger(value) && value > 0 && value <= 2147483647
? null : { positiveInteger: true };
};