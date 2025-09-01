
// import { Component } from '@angular/core';
// import { Product } from '../services/product';
// import { CommonModule } from '@angular/common';
// import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
// import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs';
// import { Search } from '../services/search';
// import { ActivatedRoute, RouterLink } from '@angular/router';
// import { CartProduct } from '../services/cart-product';

// @Component({
//   selector: 'app-home',
//   imports: [CommonModule, ReactiveFormsModule, RouterLink],
//   templateUrl: './home.html',
//   styleUrl: './home.css'
// })
// export class Home {
//   products:any[]=[];
//   filteredProduct:any[]=[];
//   count: number[] = [];
//   categories: any[] = [];// why any don't know
//   category:string='';
//   searchForm: FormGroup = new FormGroup({
//     search: new FormControl('')
//   })
//   productList: any;
//   allProducts: any[] = [];
//   //users:any|undefined;
//   constructor(private productSevice: Product, private searchService: Search, private cartService: CartProduct,private route:ActivatedRoute) {
//     productSevice.getProductList().subscribe(products=>this.products=products);
//     route.queryParamMap.subscribe(params=>{
//       this.category=params.get('category')||'all';
//       this.filteredProduct=(this.category)?
//       this.products.filter((p:any)=>p.category===this.category):
//       this.products;
//     })
//   }
//   ngOnInit() {
//     this.productSevice.getProductList().subscribe((data: any) => {
//       this.productList = data.products;
//       this.allProducts = data.products;

//       this.categories = [...new Set(this.productList.map((p: any) => p.category))];

//       this.productList.forEach((product: any) => {// ⭐ CHANGED
//         if (this.cartService.getQuan(product) == undefined) {
//           this.count[product.id] = 0;  // ⭐ CHANGED
//            }
//            else
//             this.count[product.id] = this.cartService.getQuan(product);
//         });
   
//     })
//     this.searchService.search$.subscribe(searchText => {
//       this.filterProducts(searchText);
//     });
//   }

// // ⭐ ADDED → Filter products based on search text
// filterProducts(searchText: string) {
//   if (!searchText) {
//     this.productList = [...this.allProducts];
//   } else {
//     const lower = searchText.toLowerCase();
//     this.productList = this.allProducts.filter(p =>
//       p.title.toLowerCase().includes(lower) ||
//       p.category.toLowerCase().includes(lower)
//     );
//   }
// }
// add(product: any) {

//   if (this.count[product.id] == 0) {// ⭐ CHANGED
//     this.count[product.id]++;// ⭐ CHANGED
//     this.cartService.addProduct(product, this.count[product.id]);
//   }
//   else {
//     this.count[product.id]++;// ⭐ CHANGED
//   }

// }
// inc(product: any) {
//   this.count[product.id]++;// ⭐ CHANGED
//   this.cartService.addProduct(product, this.count[product.id]);// ⭐ CHANGED
// }
// dec(product: any) {

//   this.count[product.id]--;// ⭐ CHANGED
//   this.cartService.decProduct(product, this.count[product.id]);// ⭐ CHANGED
// }
// }

import { Component } from '@angular/core';
import { Product } from '../services/product';
import { CommonModule } from '@angular/common';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { Search } from '../services/search';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CartProduct } from '../services/cart-product';

@Component({
  selector: 'app-home',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  products: any[] = [];  // ⭐ CHANGED → Ensure array type
  filteredProduct: any[] = [];  // ⭐ CHANGED → Ensure array type
  count: number[] = [];
  categories: string[] = [];  // ⭐ CHANGED → Better type instead of "any[]"
  category: string = '';  
  searchForm: FormGroup = new FormGroup({
    search: new FormControl('')
  });

  constructor(
    private productSevice: Product,
    private searchService: Search,
    private cartService: CartProduct,
    private route: ActivatedRoute // ⭐ CHANGED → Make route private
  ) {}

  ngOnInit() {
    // ⭐ CHANGED → Fetch product list first
    this.productSevice.getProductList().subscribe((data: any) => {
      this.products = data.products; // ⭐ CHANGED
      this.filteredProduct = this.products; // ⭐ ADDED → Show all products initially
      this.categories = [...new Set(this.products.map((p: any) => p.category))]; // ⭐ CHANGED

      // ⭐ ADDED → Initialize count array
      this.products.forEach((product: any) => {
        if (this.cartService.getQuan(product) === undefined) {
          this.count[product.id] = 0;
        } else {
          this.count[product.id] = this.cartService.getQuan(product);
        }
      });

      // ⭐ ADDED → Listen to query params after products are loaded
      this.route.queryParamMap.subscribe(params => {
        this.category = params.get('category') || 'all';
        this.filteredProduct =
          this.category === 'all'
            ? this.products
            : this.products.filter((p: any) => p.category === this.category);
      });
    });

    // ⭐ CHANGED → Search filter also updates filteredProduct
    this.searchService.search$.subscribe(searchText => {
      this.filterProducts(searchText);
    });
  }

  // ⭐ CHANGED → Search filter works on filtered products
  filterProducts(searchText: string) {
    if (!searchText) {
      this.filteredProduct = [...this.products];
    } else {
      const lower = searchText.toLowerCase();
      this.filteredProduct = this.products.filter(p =>
        p.title.toLowerCase().includes(lower) ||
        p.category.toLowerCase().includes(lower)
      );
    }
  }

  // ⭐ CART METHODS (UNCHANGED)
  add(product: any) {
    if (this.count[product.id] == 0) {
      this.count[product.id]++;
      this.cartService.addProduct(product, this.count[product.id]);
    } else {
      this.count[product.id]++;
    }
  }
  inc(product: any) {
    this.count[product.id]++;
    this.cartService.addProduct(product, this.count[product.id]);
  }
  dec(product: any) {
    this.count[product.id]--;
    this.cartService.decProduct(product, this.count[product.id]);
  }
}
