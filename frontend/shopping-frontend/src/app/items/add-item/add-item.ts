import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ItemService } from '../../services/item.service';
import { Item } from '../../models/item.model';

@Component({
  selector: 'app-add-item',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './add-item.html',
  styleUrl: './add-item.css'
})
export class AddItemComponent {
  item: Item = {
    name: '',
    category: '',
    price: 0,
    manufactureDate: '',
    expiryDate: ''
  };

  constructor(private itemService: ItemService, private router: Router) { }

  onSubmit() {
    this.itemService.createItem(this.item).subscribe({
      next: () => {
        alert('Item added successfully!');
        this.router.navigate(['/view-items']);
      },
      error: (err) => {
        console.error('Error adding item', err);
        alert('Failed to add item. Check console.');
      }
    });
  }
}