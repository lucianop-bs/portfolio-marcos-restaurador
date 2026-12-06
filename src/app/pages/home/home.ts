import { Component } from '@angular/core';
import { HeroCarousel } from './sections/hero-carousel/hero-carousel';
import { Servicos } from './sections/servicos/servicos';
import { Sobre } from './sections/sobre/sobre';

@Component({
  imports: [HeroCarousel, Servicos, Sobre],
  selector: 'app-home',
  templateUrl: './home.html',
})
export class Home {}
