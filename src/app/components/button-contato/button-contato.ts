import { Component } from '@angular/core';
import { CONTATO } from '../../contato';

@Component({
  selector: 'app-button-contato',
  styleUrl: './button-contato.css',
  templateUrl: './button-contato.html',
})
export class ButtonContato {
  protected readonly LINK_WHATSAPP = CONTATO.whatsapp;
}
