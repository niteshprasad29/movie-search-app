import { Pipe, PipeTransform } from '@angular/core';
@Pipe({
  name: 'rating',
  standalone: true,
  pure: true
})
export class RatingPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    if (value == null) return 'N/A';
    return (value || 0).toFixed(1);
  }
}

