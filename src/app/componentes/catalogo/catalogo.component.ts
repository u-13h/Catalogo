import { Component, OnInit, inject, ChangeDetectorRef } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Product } from "../../modelo/product";
import { ProductoServicio } from "../../servicios/product.service";
import { CarritoService } from '../../servicios/carrito.service';
import { CarritoComponent } from "../carrito/carrito.component";

@Component({
  selector: 'app-catalogo',
  imports: [CommonModule, CarritoComponent],
  templateUrl: './catalogo.component.html',
  styleUrls: ['./catalogo.component.css'],
  standalone: true
})
export class CatalogoComponent implements OnInit {
  private carritoService = inject(CarritoService);
  productos: Product[] = [];

  constructor(private productoServicio: ProductoServicio, private cd: ChangeDetectorRef) {}

  async ngOnInit() {
    try {
      this.productos = await this.productoServicio.getProductos();
      console.log('Productos cargados:', this.productos);
      this.cd.detectChanges(); 
    } catch (err) {
      console.error('Error cargando productos', err);
    }
  }

  agregar(producto: Product) {
    this.carritoService.agregar(producto);
    console.log('Producto agregado al carrito:', producto);
  }

  trackById(index: number, item: Product) {
    return item.id;
  }
}
