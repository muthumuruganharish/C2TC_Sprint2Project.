import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common'; // Import CommonModule for *ngFor, etc.
import { RouterLink } from '@angular/router';
import { ItemService } from '../../services/item.service';
import { Item } from '../../models/item.model';

@Component({
  selector: 'app-view-items',
  standalone: true,
  imports: [CommonModule, RouterLink], // Add CommonModule here
  templateUrl: './view-items.html',
  styleUrl: './view-items.css'
})
export class ViewItemsComponent implements OnInit {
  items: Item[] = [];
  errorMessage: string = '';

  constructor(private itemService: ItemService, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.loadItems();
  }

  loadItems() {
    this.itemService.getAllItems().subscribe({
      next: (data) => {
        console.log('API Response for items:', data);
        this.items = data;
        this.errorMessage = ''; // Clear error on success
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error fetching items', err);
        this.errorMessage = 'Failed to load items: ' + (err.message || err.statusText);
        this.cdr.detectChanges();
      }
    });
  }

  deleteItem(id: number | undefined) {
    if (id === undefined) return;
    if (confirm('Are you sure you want to delete this item?')) {
      this.itemService.deleteItem(id).subscribe({
        next: () => {
          this.loadItems(); // Reload list
        },
        error: (err) => {
          console.error('Error deleting item', err);
          alert('Failed to delete item.');
        }
      });
    }
  }
}