import { Component, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { AnimalModelo } from '../modelos/AnimalModelo';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-animal',
  imports: [CommonModule, FormsModule],
  templateUrl: './animal.html',
  styleUrl: './animal.css',
})
export class Animal implements OnInit, OnChanges{
  public animales: Array<AnimalModelo>;

  public especieIntroducida: string = "";

  constructor() {
    this.animales = [
      new AnimalModelo("Tortuguita", "Celeste", 303.99, "marina", true),
      new AnimalModelo("Itachi", "Negro", 10000, "volador", false),
      new AnimalModelo("Panda", "Blanco", 999, "perezoso", false),
    ];

    console.log("Ejecutado constructor");
  }

  ngOnInit(): void {
    console.log("Ejecutado ngOnInit");
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log("Ejecutando ngOnChanges " + changes)
  }

  // *ngIf
  // *ngFor
  // [ngSwitch] y *ngSwitchCase

  public borrar(indice: number) {
    let animal = this.animales[indice];
    if (animal.especie === 'Itachi') {
      console.log("vete a tomar por saco");
    } else {
      this.animales.splice(indice, 1);
    }
  }

  public onBlur() {
    console.log("Blur");
  }
  
  public keyUp() {
    console.log("Pulsada una tecla");
  }

  public agregar() {
    if (this.especieIntroducida === "") {
      return;
    }
    this.animales.push(new AnimalModelo(this.especieIntroducida, "rojo", 500, "peludo", false));
    this.especieIntroducida = "";
  }
}
