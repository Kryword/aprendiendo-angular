import { Component } from '@angular/core';
import { Animal } from './animal/animal';
import { configuracion } from './modelos/Configuracion';

@Component({
  selector: 'app-root',
  imports: [Animal],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  public configuracion = configuracion;
}
