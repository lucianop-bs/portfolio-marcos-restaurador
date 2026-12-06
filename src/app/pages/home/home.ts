import { Component } from '@angular/core';
import { Contato } from './sections/contato/contato';
import { HeroCarousel } from './sections/hero-carousel/hero-carousel';
import { Servicos } from './sections/servicos/servicos';
import { Sobre } from './sections/sobre/sobre';

@Component({
  imports: [HeroCarousel, Sobre, Servicos, Contato],
  selector: 'app-home',
  templateUrl: './home.html',
})
export class Home {}
