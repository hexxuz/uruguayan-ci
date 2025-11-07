import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'documentNumber',
  standalone: false
})
export class DocumentNumberPipe implements PipeTransform {

  transform(value: number | null | undefined): string {
    if (value === null || value === undefined) {
      return '';
    }

    // Convert to string and remove any existing formatting
    const numStr = value.toString().replace(/\D/g, '');

    if (numStr.length === 0) {
      return '';
    }

    // Separate the last digit (check digit)
    const checkDigit = numStr.slice(-1);
    const mainNumber = numStr.slice(0, -1);

    // Format the main number with thousands separators (dots)
    const formatted = mainNumber.replace(/\B(?=(\d{3})+(?!\d))/g, '.');

    // Combine with the check digit separated by a dash
    return `${formatted}-${checkDigit}`;
  }

}
