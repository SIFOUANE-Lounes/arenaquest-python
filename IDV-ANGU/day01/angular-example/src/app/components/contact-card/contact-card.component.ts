import { Component } from '@angular/core';

@Component({
  selector: 'app-contact-card',
  templateUrl: './contact-card.component.html',
  styleUrls: ['./contact-card.component.css']
})
export class ContactCardComponent {
  name = 'Amina Diallo';
  role = 'Customer Success Manager';
  email = 'amina.diallo@code2work.io';
  city = 'Paris';
  addedDate = new Date('2024-01-15');
  status = 'Active';
  profileImageUrl = 'https://via.placeholder.com/96x96.png?text=AD';
  profileImageAlt = 'Portrait de Amina Diallo';
  isFavorite = false;
  notes = 'Pilote la relation client et les comptes stratégiques.';

  toggleFavorite(): void {
    this.isFavorite = !this.isFavorite;
  }

  get formattedStatus(): string {
    return this.isFavorite ? `${this.status} ⭐` : this.status;
  }
}
