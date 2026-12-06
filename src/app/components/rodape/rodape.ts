import { Component } from '@angular/core';
import { CONTATO } from '../../contato';

@Component({
  selector: 'app-rodape',
  styleUrl: './rodape.css',
  templateUrl: './rodape.html',
})
export class Rodape {
  protected readonly contato = CONTATO;
  protected readonly ano = new Date().getFullYear();
}
