import { TableAction, TableColumn } from '../../../shared/models/table.model';
import { Course } from '../models/course.model';

export const COURSE_TABLE_COLUMNS: TableColumn<Course>[] = [
  { key: 'id', label: 'ID' },
  { key: 'courseName', label: 'Course Name', sortable: true },
  { key: 'instructorName', label: 'Instructor' },
  { key: 'category', label: 'Category' },
  { key: 'duration', label: 'Duration', type: 'number', sortable: true },
  { key: 'price', label: 'Price', type: 'currency', sortable: true },
  { key: 'status', label: 'Status', type: 'status' },
  { key: 'createdDate', label: 'Created Date', type: 'date', sortable: true },
];

export const COURSE_TABLE_ACTIONS: TableAction[] = [
  { key: 'view', label: 'View', icon: '👁' },
  { key: 'edit', label: 'Edit', icon: '✏️', style: 'primary' },
  { key: 'delete', label: 'Delete', icon: '🗑', style: 'danger' },
];
