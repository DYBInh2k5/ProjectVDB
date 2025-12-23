import { Injectable , inject} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs/internal/Observable';
import { Item } from '../models/item';

@Injectable({
  providedIn: 'root'
})
export class ItemService {
  private base = 'http://localhost:8000/api';

  constructor(private http: HttpClient) {}

  getItems(): Observable<Item[]> {
    return this.http.get<Item[]>(`${this.base}/items`);
  }

  insertItem(item: Item): Observable<Item> {
    return this.http.post<Item>(`${this.base}/insert`, item);
  }

  updateItem(id: string, item: Partial<Item>): Observable<Item> {
    return this.http.put<Item>(`${this.base}/items/${id}`, item);
  }

  deleteItem(id: string): Observable<{ success: boolean; removed?: Item }> {
    return this.http.delete<{ success: boolean; removed?: Item }>(`${this.base}/items/${id}`);
  }
}
