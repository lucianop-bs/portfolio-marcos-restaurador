import { Component } from '@angular/core';
import { Revelar } from '../../../../components/revelar/revelar';
import { CONTATO } from '../../../../contato';

@Component({
  imports: [Revelar],
  selector: 'app-contato',
  styleUrl: './contato.css',
  templateUrl: './contato.html',
})
export class Contato {
  protected readonly contato = CONTATO;
}
