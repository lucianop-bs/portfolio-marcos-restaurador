import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { Rodape } from './components/rodape/rodape';
import { WhatsappFlutuante } from './components/whatsapp-flutuante/whatsapp-flutuante';

@Component({
  imports: [RouterOutlet, Navbar, Rodape, WhatsappFlutuante],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {}
