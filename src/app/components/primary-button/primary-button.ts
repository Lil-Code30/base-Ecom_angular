import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-primary-button',
  imports: [],
  template: `
    <button
      (click)="btnClicked.emit()"
      class="bg-blue-500 text-white font-bold py-2 px-4 rounded hover:bg-blue-600 hover:cursor-pointer"
    >
      {{ label() }}
    </button>
  `,
  styles: ``,
})
export class PrimaryButton {
  label = input('');

  btnClicked = output();
}
