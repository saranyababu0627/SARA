import { Component } from '@angular/core';
import { CustomerService } from '../service/customer.service';
import { ProductService } from '../service/product.service';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [JsonPipe],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

   products: any;
  customers: any;

  constructor(private productService: ProductService,
    private customerService: CustomerService
  ) {}

  ngOnInit() {
    this.productService.getProducts().subscribe(data => this.products = data);
    this.customerService.getCustomers().subscribe(data => this.customers = data);
  }
}
