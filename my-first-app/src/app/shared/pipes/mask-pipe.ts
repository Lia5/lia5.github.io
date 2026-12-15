import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'mask',
  standalone: true,
})
export class MaskPipe implements PipeTransform {
  transform(
    value: string | number | null | undefined,
    visibleCount = 4,
    maskChar = '*'
  ): string {
    if (value === null || value === undefined) return '';

    const str = String(value);
    if (str.length <= visibleCount) return str;

    return maskChar.repeat(str.length - visibleCount) + str.slice(-visibleCount);
  }
}