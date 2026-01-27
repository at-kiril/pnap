import { Component, OnInit } from '@angular/core';
import { Igra } from '../igra/igra';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
export interface CardIF {
  id: number;
  value: string;
  flipped: boolean;
  matched: boolean;
}

@Component({
  selector: 'app-tabla',
  standalone: true,          
  imports: [Igra,CommonModule],           
  templateUrl: './tabla.html',
  styleUrls: ['./tabla.css'], 
})
export class Tabla implements OnInit {
  cards: CardIF[] = [];
  selectedCards: CardIF[] = [];
  obidi=0;
  pobedeno=false;
  ngOnInit(): void {
    this.initializeCards();
  }
  constructor(private cdr: ChangeDetectorRef) {}
  initializeCards() {
    const values = [
      'slikite/s1.jpg',
      'slikite/s2.jpg',
      'slikite/s3.jpg',
      'slikite/s4.jpg',
      'slikite/s5.jpg',
      'slikite/s6.jpg'
    ];

    this.cards = [...values, ...values]
      .map((value, index) => ({
        id: index,
        value,
        flipped: false,
        matched: false
      }))
      .sort(() => Math.random() - 0.5);
  }

  selectedCard(card: CardIF) {
    if (this.selectedCards.length < 2 && !card.flipped) {
      card.flipped = true;
      this.selectedCards.push(card);

      if (this.selectedCards.length === 2) {
        this.obidi++;
        setTimeout(() => this.checkMatch(), 800);
      }
    }
  }

checkMatch() {
  const [card1, card2] = this.selectedCards;

  if (card1.value === card2.value) {
    card1.matched = card2.matched = true;
  } else {
    card1.flipped = card2.flipped = false;
  }

  this.selectedCards = [];
  this.cdr.detectChanges(); 

  if (this.cards.every(c => c.matched)) {
    this.pobedeno = true;
    this.cdr.detectChanges(); 
  }

}
  resetGame() {
    this.initializeCards();
    this.selectedCards=[];
    this.obidi=0;
    this.pobedeno=false;
  }
}
