import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private api = "https://dummyjson.com/users"

  constructor(private http: HttpClient) { }

  getUsers() {
    return this.http.get<any>(this.api).pipe(
      map(res => res.users)
    );
  }
}
