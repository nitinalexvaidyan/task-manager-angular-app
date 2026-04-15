import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef, GridApi, GridReadyEvent, GridOptions } from 'ag-grid-community';

import { Task } from '../../models/task.model';
import * as TaskActions from '../../../store/tasks/task.actions';
import { selectTasks, selectLoading, selectError } from '../../../store/tasks/task.selectors';
import { TaskFormComponent } from '../task-form/task-form';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { ActionCellRendererComponent } from '../action-cell-renderer/action-cell-renderer';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, AgGridAngular, MatIconModule, ActionCellRendererComponent],
  templateUrl: './task-list.html',
})
export class TaskList implements OnInit {
  private store = inject(Store);
  private dialog = inject(MatDialog);

  // Grid data
  rowData: Task[] = [];

  // Grid API reference
  gridApi!: GridApi;

  // 9.4 Define column definitions
  columnDefs: ColDef[] = [
    {
      field: 'id',
      headerName: 'ID',
      width: 80,
      // 9.5 Enable sorting
      sortable: true,
      // 9.6 Enable filtering
      // ✅ THIS is where checkbox goes
      checkboxSelection: true,

      // ✅ Header checkbox (select all)
      headerCheckboxSelection: true,

      filter: true,
      filterParams: {
        filterOptions: ['equals', 'notEqual', 'inRange'],
        maxNumConditions: 1,
      },
    },
    {
      field: 'title',
      headerName: 'Title',
      width: 250,
      sortable: true,
      filter: 'agTextColumnFilter',
      filterParams: {
        placeholderText: 'Search title...',
      },
      // Make column resizable
      resizable: true,
    },
    {
      field: 'description',
      headerName: 'Description',
      width: 300,
      sortable: true,
      filter: 'agTextColumnFilter',
      resizable: true,
      // Auto-size column to fit content
      autoHeight: true,
    },
    {
      field: 'completed',
      headerName: 'Completed',
      width: 100,
      sortable: true,
      filter: true,
      cellRenderer: (params: any) => {
        return params.value ? '✓ Yes' : '✗ No';
      },
    },
    {
      headerName: 'Actions',
      width: 150,
      cellRenderer: ActionCellRendererComponent,
      cellRendererParams: {
        onEdit: (data: any) => this.onEditTask(data),
        onDelete: (data: any) => this.onDeleteTask(data),
      },
    },
  ];

  // Grid options
  gridOptions: GridOptions<Task> = {
    // Pagination
    pagination: true,
    paginationPageSize: 10,
    paginationPageSizeSelector: [10, 20, 50, 100],

    // ✅ FIXED (typed correctly)
    rowSelection: 'multiple' as const,

    // Column resizing
    defaultColDef: {
      resizable: true,
    },

    // Column reordering
    suppressDragLeaveHidesColumns: true,

    // Row height
    rowHeight: 40,
    headerHeight: 50,

    // ✅ FIXED (new API names)
    enableRangeSelection: true,
    enableCellTextSelection: true,

    // Overlays
    loadingOverlayComponent: 'customLoadingOverlay',
    noRowsOverlayComponent: 'customNoRowsOverlay',

    // Grid ready
    onGridReady: (params: GridReadyEvent) => {
      this.onGridReady(params);
    },
  };

  tasks$ = this.store.select(selectTasks);
  loading$ = this.store.select(selectLoading);
  error$ = this.store.select(selectError);

  ngOnInit(): void {
    this.store.dispatch(TaskActions.loadTasks());

    // this.store.select(selectTasks).subscribe((tasks) => {
    //   if (tasks && tasks.length > 0) {
    //     const formattedTasks = tasks.map((task) => ({
    //       ...task,
    //       id: Number(task.id), // 🔥 FIX
    //       createdAt: new Date(task.createdAt), // 🔥 FIX
    //     }));

    //     this.rowData = [...tasks]; // 🔥 trigger change detection
    //     console.log(' tasks:', tasks);
    //     console.log('rowData tasks:', this.rowData);
    //   }
    // });
  }

  // 9.13 onGridReady event handler
  onGridReady(params: GridReadyEvent): void {
    this.gridApi = params.api;

    // Auto-size all columns to fit content
    this.gridApi.sizeColumnsToFit();

    // Or fit specific columns
    // this.gridApi.autoSizeAllColumns();
  }

  // Export to CSV
  exportToCsv(): void {
    this.gridApi.exportDataAsCsv({
      fileName: 'tasks-export.csv',
    });
  }

  // Export to Excel (Enterprise)
  exportToExcel(): void {
    if (this.gridApi.exportDataAsExcel) {
      this.gridApi.exportDataAsExcel({
        fileName: 'tasks-export.xlsx',
        sheetName: 'Tasks',
      });
    }
  }

  // Select all rows
  selectAll(): void {
    this.gridApi.selectAll();
  }

  // Deselect all rows
  deselectAll(): void {
    this.gridApi.deselectAll();
  }

  onEditTask(task: any): void {
    console.log('Edit clicked', task);
  }

  onDeleteTask(task: any): void {
    console.log('Delete clicked', task);
    if (!confirm('Are you sure you want to delete?')) return;

    // 🔥 Dispatch action instead of calling service
    this.store.dispatch(TaskActions.deleteTask({ id: task.id }));
  }

  openDialog() {
    this.dialog.open(TaskFormComponent, {
      width: '800px', // 🔥 increase
      maxWidth: '90vw', // 🔥 responsive
      panelClass: 'custom-dialog',
    });
  }
}
