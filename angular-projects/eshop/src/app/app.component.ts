import { Component, signal, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Api, Products } from './service/api';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent implements OnInit {
  ngOnInit(): void {
    this.getProducts();
  }

  private readonly apiService = inject(Api);  
  productList = signal<Products[]>([]);

  getProducts() {
    this.apiService.getProducts().subscribe({
      next: (data) => {
        this.productList.set(data);        
        console.log(data);
      },
      error: (err) => console.error('Error en GET:', err)
    });
  }

  deleteProduct(id: number) {
    this.apiService.deleteProduct(id).subscribe({
      next: () => {
        this.getProducts();
      },
      error: (err) => console.error('Error en DELETE:', err)
    });
  }
}
