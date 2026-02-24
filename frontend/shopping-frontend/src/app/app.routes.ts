import { Routes } from '@angular/router';
import { AddItemComponent } from './items/add-item/add-item';
import { ViewItemsComponent } from './items/view-items/view-items';
import { UpdateItemComponent } from './items/update-item/update-item';
import { OrderCreateComponent } from './orders/create/order-create';
import { OrderSearchComponent } from './orders/search/order-search';

export const routes: Routes = [
  { path: 'add-item', component: AddItemComponent },
  { path: 'update-item/:id', component: UpdateItemComponent },
  { path: 'view-items', component: ViewItemsComponent },
  { path: 'create-order', component: OrderCreateComponent },
  { path: 'search-order', component: OrderSearchComponent },
  { path: '', redirectTo: 'view-items', pathMatch: 'full' }
];
