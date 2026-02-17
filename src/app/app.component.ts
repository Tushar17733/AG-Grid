import { Component, OnInit } from '@angular/core';
import { AgGridModule } from "ag-grid-angular";
import { ColDef } from 'ag-grid-community';
import { filter } from 'rxjs';
import { ProductService } from './services/product.service';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})

export class AppComponent implements OnInit {

  rowData: any[] = [];

  columnDefs: ColDef[] = [
    { field: 'id', sortable: true, filter: true, width: 90 },
    { field: 'firstName', sortable: true, filter: true },
    { field: 'lastName', sortable: true, filter: true },
    { field: 'username', sortable: true, filter: true },
    { field: 'username', sortable: true, filter: true },

    { field: 'username', sortable: true, filter: true },

    { field: 'username', sortable: true, filter: true },

    { field: 'username', sortable: true, filter: true },

    { field: 'email', sortable: true, filter: true },
    { field: 'gender', sortable: true, filter: true },
    { field: 'age', sortable: true, filter: 'agNumberColumnFilter',valueFormatter:p=>p.value + " years" },
    { field: 'height', sortable: true, filter: 'agNumberColumnFilter' ,valueFormatter:p=>p.value+'cm'},
    { field: 'weight', sortable: true, filter: 'agNumberColumnFilter' }
  ];

  defaultColDef: ColDef = {
    sortable: true,
    resizable: true,
  };

  constructor(private productService: ProductService) { }

  ngOnInit(): void {
    this.productService.getUsers().subscribe(data => {
      this.rowData = data;
    });
  }
}
