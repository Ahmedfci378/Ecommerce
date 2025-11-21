import { Directive, ElementRef } from '@angular/core';

@Directive({
  selector: '[appShadow]',
  host:{'(mouseover)':'onMouseOver()',
  '(mouseout)':'onMouseOut()'}
})
export class Shadow {

  constructor(private  el:ElementRef) {
      
   }
   onMouseOver(){
    this.el.nativeElement.classList.add('shadow-lg');
  }
   onMouseOut(){
    this.el.nativeElement.classList.remove('shadow-lg');
 
  }
}
