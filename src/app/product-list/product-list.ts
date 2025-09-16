import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-list',
  imports: [CommonModule, RouterModule, RouterLink],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList {

  products = [

    {id: 1, name: "Phone", price: 5000, stock: 3},
    {id: 2, name: "Laptop", price: 20000, stock: 2},
    {id: 3, name: "Desktop", price: 60000, stock: 1},
    {id: 4, name: "Bike", price: 7500, stock: 0},
    {id: 5, name: "Bag", price: 1500, stock: 5}

  ]

  currentCart = [];

  filteredItems = [...this.products];
  searchTerm: string = '';


  addFilter(): void {
    if (!this.searchTerm) {
      this.filteredItems = [...this.products];
      return;
    } 
    const lowerCaseSearch = this.searchTerm.toLowerCase();
    this.filteredItems = this.products.filter(product => product.name.toLowerCase().includes(lowerCaseSearch));
  }

}
