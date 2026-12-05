import { Component } from '@angular/core';
import { HeroCarousel } from '../../components/hero-carousel/hero-carousel';

@Component({
  imports: [HeroCarousel],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
