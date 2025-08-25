import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class Search {
   private searchSource = new BehaviorSubject<string>('');  // ⭐ ADDED
  search$ = this.searchSource.asObservable();             // ⭐ ADDED

  updateSearch(value: string) {                            // ⭐ ADDED
    this.searchSource.next(value);
  } 
}
