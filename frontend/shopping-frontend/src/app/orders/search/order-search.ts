import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OrderService } from '../../services/order.service';
import { OrderDTO } from '../../models/order.model';

@Component({
    selector: 'app-order-search',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './order-search.html',
})
export class OrderSearchComponent {
    searchId: number | null = null;
    order: OrderDTO | null = null;
    error: string = '';

    recentOrders: OrderDTO[] = [];

    constructor(private orderService: OrderService) { }

    ngOnInit() {
        this.loadRecentOrders();
    }

    loadRecentOrders() {
        this.orderService.getAllOrders().subscribe({
            next: (data) => this.recentOrders = data,
            error: (err) => console.error('Failed to load recent orders', err)
        });
    }

    search() {
        if (!this.searchId) return;
        this.error = '';
        this.order = null;

        this.orderService.searchOrderById(this.searchId).subscribe({
            next: (data) => {
                this.order = data;
                if (!data) this.error = 'Order not found';
            },
            error: (err) => {
                console.error('Search error', err);
                if (err.status === 500 || err.status === 404) {
                    this.error = `Order ID ${this.searchId} not found.`;
                } else {
                    this.error = 'An error occurred while searching.';
                }
            }
        });
    }

    cancelOrder() {
        if (!this.order || !this.order.id) return;
        if (confirm('Cancel this order?')) {
            this.orderService.cancelOrder(this.order.id).subscribe({
                next: (msg) => {
                    alert(msg);
                    this.search(); // Refresh
                    this.loadRecentOrders(); // Refresh list
                },
                error: (err) => console.error(err)
            });
        }
    }
}
