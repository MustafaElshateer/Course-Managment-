import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import {
  TableColumn,
  TableAction,
  TableActionEvent,
  TableActionKey,
  SortDirection,
  TablePagination,
  TablePageChangeEvent,
  TableColumnKey,
} from '../../models/table.model';

@Component({
  selector: 'app-reusable-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reusable-table.html',
  styleUrl: './reusable-table.scss',
})
export class ReusableTable<T extends Record<string, unknown>> {
  @Input() columns: TableColumn<T>[] = [];
  @Input() data: T[] = [];
  @Input() actions: TableAction[] = [];
  @Input() loading = false;
  @Input() emptyMessage = 'No data found';

  @Input() sortKey: TableColumnKey<T> | null = null;
  @Input() sortDirection: SortDirection = 'asc';

  @Input() pagination: TablePagination | null = null;

  @Output() actionClick = new EventEmitter<TableActionEvent<T>>();
  @Output() sortChange = new EventEmitter<TableColumnKey<T>>();
  @Output() pageChange = new EventEmitter<TablePageChangeEvent>();

  onAction(action: TableAction['key'], row: T): void {
    this.actionClick.emit({ action, row });
  }

  onSort(column: TableColumn<T>): void {
    if (!column.sortable) return;

    this.sortChange.emit(column.key);
  }

  getStringValue(row: T, key: TableColumnKey<T>): string {
    const value = row[key];

    if (value === null || value === undefined) {
      return '';
    }

    return String(value);
  }

  getNumberValue(row: T, key: TableColumnKey<T>): number {
    const value = row[key];

    if (typeof value === 'number') {
      return value;
    }

    return Number(value);
  }

  getDateValue(row: T, key: TableColumnKey<T>): string | number | Date {
    const value = row[key];

    if (value instanceof Date) {
      return value;
    }

    if (typeof value === 'string' || typeof value === 'number') {
      return value;
    }

    return '';
  }

  getStatusClass(status: string): string {
    if (status === 'Active') return 'bg-green-100 text-green-700';
    if (status === 'Draft') return 'bg-yellow-100 text-yellow-700';
    if (status === 'Archived') return 'bg-red-100 text-red-700';

    return 'bg-gray-100 text-gray-700';
  }

  getActionClass(action: TableAction): string {
    if (action.style === 'danger') {
      return 'text-red-600 hover:bg-red-50';
    }

    if (action.style === 'primary') {
      return 'text-blue-600 hover:bg-blue-50';
    }

    return 'text-gray-600 hover:bg-gray-100';
  }

  getSortIcon(column: TableColumn<T>): string {
    if (!column.sortable) return '';

    if (this.sortKey !== column.key) return '↕';

    return this.sortDirection === 'asc' ? '↑' : '↓';
  }

  get totalPages(): number {
    if (!this.pagination) return 0;

    return Math.ceil(this.pagination.totalItems / this.pagination.pageSize);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, index) => index + 1);
  }

  get startItem(): number {
    if (!this.pagination || this.pagination.totalItems === 0) return 0;

    return (this.pagination.page - 1) * this.pagination.pageSize + 1;
  }

  get endItem(): number {
    if (!this.pagination) return 0;

    return Math.min(this.pagination.page * this.pagination.pageSize, this.pagination.totalItems);
  }

  goToPage(page: number): void {
    if (!this.pagination) return;
    if (page < 1 || page > this.totalPages) return;

    this.pageChange.emit({
      page,
      pageSize: this.pagination.pageSize,
    });
  }

  onPageSizeChange(value: string): void {
    const pageSize = Number(value);

    if (!this.pagination || Number.isNaN(pageSize)) return;

    this.pageChange.emit({
      page: 1,
      pageSize,
    });
  }
}
