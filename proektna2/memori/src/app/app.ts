import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { Igra } from './igra/igra';
import { Tabla } from './tabla/tabla';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Igra,ReactiveFormsModule,Tabla],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('memori');
}
