import { Injectable } from '@angular/core';


@Injectable({
  providedIn: 'root'
})
export class CartProduct {
  productData: any[] = [];
  amount: number[] = [];
  addProduct(product: any, quantity: number) {
    this.amount[product.id] = quantity;
    if ( this.amount[product.id] == 1) {
      this.productData.push(product);
      console.log(this.productData);
      // this.productData.forEach((product: any) => {
      //     this.amount[product.id] = 0;  // ⭐ CHANGED
      //   });
    }
    else {
      quantity++;
    }
    

  }
  getProductData() {
    return this.productData;
  }
  getAmount() {
    return this.amount;
  }
  removeProductData(product: any) {
    const index = this.productData.indexOf(product);
    if (index !== -1) {
      this.productData.splice(index, 1);  // ✅ Removes 1 item at given index
    }
    this.getProductData()
    
  }
  decProduct(product: any, quantity: number) {
    if (quantity == 1) {
      quantity--;
      this.removeProductData(product);
      console.log(this.productData);
      // this.productData.forEach((product: any) => {
      //     this.amount[product.id] = 0;  // ⭐ CHANGED
      //   });
    }
    else {
      quantity--;
    }
    this.amount[product.id] = quantity;
  }
  getQuan(product:any){
    return this.amount[product.id];
  }
}
  

