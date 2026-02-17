import { Component } from '@angular/core';
import { ColDef, GridApi } from 'ag-grid-community';
import { ButtonRendererComponent } from '../button-renderer/button-renderer.component';

@Component({
  selector: 'app-ag',
  templateUrl: './ag.component.html',
  styleUrls: ['./ag.component.css']
})
export class AgComponent {
  gridApi: any;
  columnApi: any;

  rowData = [
    { id: 1, name: 'John', age: 25, status: 'Active' },
    { id: 2, name: 'Sara', age: 30, status: 'Active' },
    { id: 3, name: 'Mike', age: 28, status: 'Inactive' },
    { id: 4, name: 'Mike', age: 33, status: 'Active' },
    { id: 5, name: 'Mike', age: 22, status: 'Inactive' }

  ]

  columnDefs = [
    { field: 'id' ,headerCheckboxSelection:true, checkboxSelection:true},
    { field: 'name' },
    { headerName: 'Action', cellRenderer: ButtonRendererComponent },
    { field: 'age' },
    {
      field: 'status',
      cellRenderer: (params: { value: string; }) => {
        return params.value === 'Active'
          ? '<span style="color:green">Active</span>'
          : '<span style="color:red">Inactive</span>';
      }
    }

  ]
  defaultColDef = {
    sortable: true,
    flex:1
    
  }

  onGridReady(params: any) {
    this.gridApi = params.api;
    this.columnApi = params.columnApi;
  
  }
  onSelectionChanged() {
  const selectedRows = this.gridApi.getSelectedRows();
  console.log(selectedRows);
}

}
