import { Component, EventEmitter, Output } from '@angular/core';
import { Statut } from '../../../models/statut.enum';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-filtre',
  imports: [CommonModule, FormsModule],
  templateUrl: './filtre.html',
  styleUrls: ['./filtre.css']
})
export class FiltreComponent {

  statut: string = '';

  @Output() statutChange = new EventEmitter<string>();

  onChange() {
    this.statutChange.emit(this.statut);
  }
}
