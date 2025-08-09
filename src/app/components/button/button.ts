import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-button',
  imports: [],
  template: `
    <button
      (click)="btnClicked.emit()"
      class="text-red-500 bg-red-100 hover:bg-red-200 p-2 rounded hover:cursor-pointer"
    >
      {{ label() }}
    </button>
  `,
  styles: ``,
})
export class Button {
  label = input('');

  btnClicked = output();
}
