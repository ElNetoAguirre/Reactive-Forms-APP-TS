import { AbstractControl, FormArray, FormGroup, ValidationErrors } from "@angular/forms";

async function sleep() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(true)
    }, 2500);
  })
}

export class FormUtils {
  // Expresiones Regulares
  static namePattern = "([a-zA-Z]+) ([a-zA-Z]+)";
  static emailPattern = "^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$";
  static notOnlySpacesPattern = "^[a-zA-Z0-9]+$";

  static getTextError(errors: ValidationErrors, fieldName: string) {
    for(const key of Object.keys(errors)) {
      switch(key) {
        case "required":
          return "Este campo es requerido.";

        case "minlength":
          return `Mínimo de ${errors["minlength"].requiredLength} caracteres.`;

        case "min":
          return `Mínimo de ${errors["min"].min} caracteres.`;

        case "emailTaken":
          return "El email ya está siendo usado por otro usuario";

        case "repeatUsername":
          return "No se puede usar el username de 'usuario1234' en ésta app";

        case "pattern":
          if(fieldName === "name") return "El campo debe contener nombre y apellido.";
          if(fieldName === "email") return "Formato de email inválido.";
          return "Formato inválido.";

        default:
          return "Error de validación no controlado."
      }
    }
    return null;
  }

  static isValidField(form: FormGroup, fieldName: string): boolean | null {
    return (!!form.controls[fieldName].errors && form.controls[fieldName].touched)
  };

  static getFieldError(form: FormGroup, fieldName: string): string | null {
    if(!form.controls[fieldName]) return null;
    const errors = form.controls[fieldName].errors ?? {};
    return FormUtils.getTextError(errors, fieldName);
  }

  static isValidFieldInArray(formArray: FormArray, index: number) {
    return (
      formArray.controls[index].errors && formArray.controls[index].touched
    );
  }

  static getFieldErrorInArray(formArray: FormArray, index: number, fieldName: string): string | null {
    if(formArray.controls.length === 0) return null;
    const errors = formArray.controls[index].errors ?? {};
    return FormUtils.getTextError(errors, fieldName);
  }

  static isFieldOneEqualFieldTwo(field1: string, field2: string) {
    return (formGroup: AbstractControl) => {
      const field1Value = formGroup.get(field1)?.value;
      const field2Value = formGroup.get(field2)?.value;
      return field1Value === field2Value ? null : {passwordsNotEqual: true}
    }
  }

  static async checkingServerResponse(control: AbstractControl): Promise<ValidationErrors | null> {
    console.log("Validando contra servidor...");
    await sleep(); // espera 2.5 segundos
    const formValue = control.value;
    if(formValue === "hola@mundo.com") {
      return {
        emailTaken: true,
      };
    }
    return null;
  }

  static repeatUsername(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    if(value === "usuario1234") {
      return {
        repeatUsername: true,
      };
    }
    return null;
  }
}
