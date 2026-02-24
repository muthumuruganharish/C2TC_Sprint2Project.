import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { OrderService } from '../../services/order.service';
import { ItemService } from '../../services/item.service';
import { Item } from '../../models/item.model';
import { OrderItem } from '../../models/order.model';

@Component({
    selector: 'app-order-create',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './order-create.html',
})
export class OrderCreateComponent implements OnInit {
    availableItems: Item[] = [];
    orderItems: OrderItem[] = [];
    selectedItemId: number | null = null;
    selectedQuantity: number = 1;

    constructor(
        private orderService: OrderService,
        private itemService: ItemService,
        private router: Router
    ) { }

    ngOnInit() {
        this.itemService.getAllItems().subscribe(items => {
            this.availableItems = items;
        });
    }

    addItemToOrder() {
        if (!this.selectedItemId || this.selectedQuantity <= 0) return;

        const item = this.availableItems.find(i => i.id == this.selectedItemId); // loose comparison for string/number
        if (!item) return;

        const existing = this.orderItems.find(i => i.itemId === item.id);
        if (existing) {
            existing.quantity += this.selectedQuantity;
        } else {
            this.orderItems.push({
                itemId: item.id!, // Assuming ID exists
                quantity: this.selectedQuantity,
                item: item // For display purposes
            });
        }

        // Reset selection
        this.selectedQuantity = 1;
    }

    removeItem(index: number) {
        this.orderItems.splice(index, 1);
    }

    submitOrder() {
        if (this.orderItems.length === 0) return;

        // Send expected format: List<OrderItem> where each has { item: { id: ... }, quantity: ... }
        const cleanItems = this.orderItems.map(i => ({
            item: { id: i.itemId! },
            quantity: i.quantity
        }));

        this.orderService.addOrder(cleanItems).subscribe({
            next: (order) => {
                alert('Order Created! ID: ' + order.id);
                this.router.navigate(['/search-order']);
            },
            error: (err) => {
                console.error('Failed to create order', err);
                alert('Failed to create order');
            }
        });
    }
}
