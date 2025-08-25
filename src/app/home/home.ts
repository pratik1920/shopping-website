import { Component } from '@angular/core';
import { Product } from '../services/product';
import { CommonModule } from '@angular/common';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs';
import { Search } from '../services/search';
import { RouterLink } from '@angular/router';
import { CartProduct } from '../services/cart-product';

@Component({
  selector: 'app-home',
  imports: [CommonModule, ReactiveFormsModule,RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  searchForm: FormGroup = new FormGroup({
    search: new FormControl('')
  })

  productList: any;
    allProducts: any[] = [];  // ⭐ ADDED
  //users:any|undefined;
  constructor(private productSevice: Product, private searchService: Search,private cartService:CartProduct) {
  }
  ngOnInit(){
     this.productSevice.getProductList().subscribe((data:any)=>{
         this.productList=data.products;
         this.allProducts = data.products;
     })
  
   this.searchService.search$.subscribe(searchText => {
      this.filterProducts(searchText);
    });
  }

  // ⭐ ADDED → Filter products based on search text
  filterProducts(searchText: string) {
    if (!searchText) {
      this.productList = [...this.allProducts];
    } else {
      const lower = searchText.toLowerCase();
      this.productList = this.allProducts.filter(p =>
        p.title.toLowerCase().includes(lower) ||
        p.category.toLowerCase().includes(lower)
      );
    }
  }
  add(product:any){
    this.cartService.addProduct(product);

  }
  
  
}
