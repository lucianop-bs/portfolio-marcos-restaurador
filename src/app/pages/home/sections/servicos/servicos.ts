import { Component } from '@angular/core';

@Component({
  selector: 'app-servicos',
  styleUrl: './servicos.css',
  templateUrl: './servicos.html',
})
export class Servicos {
  protected readonly servicos = [
    { titulo: 'Restauração', descricao: 'Recuperação estrutural e estética de móveis antigos.' },
    { titulo: 'Marcenaria', descricao: 'Peças sob medida, feitas à mão do desenho ao acabamento.' },
    { titulo: 'Acabamento', descricao: 'Tingimento, verniz e polimento com materiais tradicionais.' },
  ];
}
