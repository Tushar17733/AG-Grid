import { Component } from '@angular/core';
import { ICellRendererAngularComp } from 'ag-grid-angular';

@Component({
  selector: 'app-button-renderer',
  templateUrl: './button-renderer.component.html',
  styleUrls: ['./button-renderer.component.css']
})

export class ButtonRendererComponent implements ICellRendererAngularComp{
params: any;

  // Runs when cell is created
  agInit(params: any): void {
    this.params = params;
  }

  // Runs when data updates
  refresh(): boolean {
    return true;
  }

}
