import { Component } from '@angular/core';
import { Revelar } from '../../../../components/revelar/revelar';
import { Trabalhos } from './trabalhos/trabalhos';

@Component({
  imports: [Revelar, Trabalhos],
  selector: 'app-sobre',
  styleUrl: './sobre.css',
  templateUrl: './sobre.html',
})
export class Sobre {}
