import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'descslice'
})
export class DescslicePipe implements PipeTransform {

  transform(value: string, args: number): string {
    return value.slice(0,args)+'...';
  }

}
