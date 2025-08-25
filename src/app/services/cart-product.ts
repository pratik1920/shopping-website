import { Injectable } from '@angular/core';


@Injectable({
  providedIn: 'root'
})
export class CartProduct {
  productData:any[]=[];
  addProduct(product:any){
  this.productData.push(product);
    console.log(this.productData);
  }
  getProductData(){
    return this.productData;
  }
  removeProductData(product:any){
  const index = this.productData.indexOf(product);
  if (index !== -1) {
    this.productData.splice(index, 1);  // ✅ Removes 1 item at given index
  }
  this.getProductData()
}
}
