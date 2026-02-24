import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OrderDTO, OrderItem } from '../models/order.model';

@Injectable({
    providedIn: 'root'
})
export class OrderService {
    private apiUrl = 'http://localhost:8080/orders';

    constructor(private http: HttpClient) { }

    addOrder(items: OrderItem[]): Observable<OrderDTO> {
        return this.http.post<OrderDTO>(`${this.apiUrl}/add`, items);
    }

    updateOrder(id: number, items: OrderItem[]): Observable<OrderDTO> {
        return this.http.put<OrderDTO>(`${this.apiUrl}/update/${id}`, items);
    }

    searchOrderById(id: number): Observable<OrderDTO> {
        return this.http.get<OrderDTO>(`${this.apiUrl}/search/${id}`);
    }

    getAllOrders(): Observable<OrderDTO[]> {
        return this.http.get<OrderDTO[]>(`${this.apiUrl}/all`);
    }

    cancelOrder(id: number): Observable<string> {
        return this.http.put(`${this.apiUrl}/cancel/${id}`, {}, { responseType: 'text' });
    }

    addItemsToOrder(id: number, items: OrderItem[]): Observable<OrderDTO> {
        return this.http.put<OrderDTO>(`${this.apiUrl}/add-items/${id}`, items);
    }
}
