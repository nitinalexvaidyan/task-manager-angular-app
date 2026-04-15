import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ICellRendererAngularComp } from 'ag-grid-angular';
import { ICellRendererParams } from 'ag-grid-community';

interface ActionCellParams extends ICellRendererParams {
  onEdit: (data: any) => void;
  onDelete: (data: any) => void;
}

@Component({
  selector: 'app-action-cell-renderer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './action-cell-renderer.html',
})
export class ActionCellRendererComponent implements ICellRendererAngularComp {
  // 🔥 Holds AG Grid data
  params!: ActionCellParams;

  // Called when cell is created
  agInit(params: ActionCellParams): void {
    this.params = params;
  }

  // Called when data updates
  refresh(params: ActionCellParams): boolean {
    this.params = params;
    return true;
  }

  // 🔥 Edit button click
  onEdit(): void {
    if (this.params?.onEdit) {
      this.params.onEdit(this.params.data);
    }
  }

  // 🔥 Delete button click
  onDelete(): void {
    if (this.params?.onDelete) {
      this.params.onDelete(this.params.data);
    }
  }
}
