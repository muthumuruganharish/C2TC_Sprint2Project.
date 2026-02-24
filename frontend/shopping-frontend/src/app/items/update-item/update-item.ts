import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ItemService } from '../../services/item.service';
import { Item } from '../../models/item.model';

@Component({
    selector: 'app-update-item',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterLink],
    templateUrl: './update-item.html',
    styleUrl: './update-item.css'
})
export class UpdateItemComponent implements OnInit {
    id: number = 0;
    item: Item = {
        name: '',
        category: '',
        price: 0,
        manufactureDate: '',
        expiryDate: ''
    };

    constructor(
        private itemService: ItemService,
        private route: ActivatedRoute,
        private router: Router
    ) { }

    ngOnInit(): void {
        this.id = this.route.snapshot.params['id'];
        this.itemService.getItemById(this.id).subscribe({
            next: (data) => {
                this.item = data;
            },
            error: (err) => {
                console.error('Error fetching item', err);
                alert('Failed to load item details.');
            }
        });
    }

    onSubmit() {
        this.itemService.updateItem(this.id, this.item).subscribe({
            next: () => {
                alert('Item updated successfully!');
                this.router.navigate(['/view-items']);
            },
            error: (err) => {
                console.error('Error updating item', err);
                alert('Failed to update item. Check console.');
            }
        });
    }
}
