export type TableColumnType = 'text' | 'number' | 'currency' | 'date' | 'status';

export type TableColumnKey<T extends Record<string, unknown>> = Extract<keyof T, string>;

export interface TableColumn<T extends Record<string, unknown>> {
  key: TableColumnKey<T>;
  label: string;
  type?: TableColumnType;
  sortable?: boolean;
}

export type TableActionKey = 'view' | 'edit' | 'delete';

export interface TableAction {
  key: TableActionKey;
  label: string;
  icon?: string;
  style?: 'primary' | 'danger' | 'default';
}

export interface TableActionEvent<T extends Record<string, unknown>> {
  action: TableActionKey;
  row: T;
}

export type SortDirection = 'asc' | 'desc';

export interface TablePagination {
  page: number;
  pageSize: number;
  totalItems: number;
}

export interface TablePageChangeEvent {
  page: number;
  pageSize: number;
}
