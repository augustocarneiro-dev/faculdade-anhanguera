import { Component } from '@angular/core';
import { Sobre } from './sobre/sobre';

@Component({
  selector: 'app-root',
  imports: [Sobre],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  titulo = 'Meu Projeto Angular — Portal Institucional';
}