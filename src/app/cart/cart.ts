import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CartProduct } from '../services/cart-product';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cart',
  imports: [RouterLink,CommonModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart {
  totalCost: number = 0;
  productList:any[]=[]
  counter:number[]=[];
  constructor(private serviceCart:CartProduct){}
  ngOnInit(){
    this.productList=this.serviceCart.getProductData();
    this.calculateTotal();
    this.productList.forEach((product: any) => {
        this.counter[product.id] = 0;  // ⭐ CHANGED
      });
    this.counter=this.serviceCart.getAmount();
    }
    calculateTotal() {
    this.totalCost = this.productList.reduce((sum, item) => sum + item.price, 0);
  }
  remove(i:any){
    this.counter[i.id] = 0; 
    this.serviceCart.removeProductData(i);
    this.calculateTotal();
  }
  
}
