import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CardIF } from '../tabla/tabla';

@Component({
  selector: 'app-igra',
  standalone: true,
  templateUrl: './igra.html',
  styleUrls: ['./igra.css'],  
})
export class Igra {
  @Input() card!: CardIF; 
  @Output() cardSelected = new EventEmitter<void>();

  get flipped() {
    return this.card.flipped;
  }

  get matched() { 
    return this.card.matched;
  }

  onSelect() {
    if (!this.flipped && !this.matched) {
      this.cardSelected.emit(); 
    }
  }
}
