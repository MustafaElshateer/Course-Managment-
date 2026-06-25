import { CommonModule } from '@angular/common';
import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';

import { ConfirmModal } from '../../../../shared/components/confirm-modal/confirm-modal';
import { ErrorState } from '../../../../shared/components/error-state/error-state';
import { ReusableTable } from '../../../../shared/components/reusable-table/reusable-table';
import {
  SortDirection,
  TableActionEvent,
  TableColumnKey,
  TablePageChangeEvent,
  TablePagination,
} from '../../../../shared/models/table.model';
import { ToastService } from '../../../../shared/service/toast.service';

import { COURSE_STATUSES } from '../../config/course-form.config';
import { COURSE_TABLE_ACTIONS, COURSE_TABLE_COLUMNS } from '../../config/course-table.config';
import { Course, CourseStatus } from '../../models/course.model';
import { CourseService } from '../../services/course';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ReusableTable, ConfirmModal, ErrorState],
  templateUrl: './course-list.html',
  styleUrl: './course-list.scss',
})
export class CourseList implements OnInit {
  private readonly courseService = inject(CourseService);
  private readonly router = inject(Router);
  private readonly toastService = inject(ToastService);
  private readonly destroyRef = inject(DestroyRef);

  readonly courses = signal<Course[]>([]);
  readonly loading = signal<boolean>(false);
  readonly deleting = signal<boolean>(false);
  readonly errorMessage = signal<string>('');

  readonly searchTerm = signal<string>('');
  readonly selectedStatus = signal<CourseStatus | ''>('');

  readonly sortKey = signal<TableColumnKey<Course> | null>(null);
  readonly sortDirection = signal<SortDirection>('asc');

  readonly page = signal<number>(1);
  readonly pageSize = signal<number>(5);

  readonly courseStatuses = COURSE_STATUSES;

  readonly columns = COURSE_TABLE_COLUMNS;
  readonly actions = COURSE_TABLE_ACTIONS;

  readonly courseToDelete = signal<Course | null>(null);
  readonly isDeleteModalVisible = signal<boolean>(false);

  readonly filteredCourses = computed(() => {
    const searchTerm = this.searchTerm().trim().toLowerCase();
    const selectedStatus = this.selectedStatus();

    return this.courses().filter((course) => {
      const matchesSearch = course.courseName.toLowerCase().includes(searchTerm);

      const matchesStatus = selectedStatus ? course.status === selectedStatus : true;

      return matchesSearch && matchesStatus;
    });
  });

  readonly sortedCourses = computed(() => {
    const key = this.sortKey();
    const direction = this.sortDirection();

    if (!key) {
      return this.filteredCourses();
    }

    return [...this.filteredCourses()].sort((firstCourse, secondCourse) => {
      const firstValue = firstCourse[key];
      const secondValue = secondCourse[key];

      const result = this.compareValues(firstValue, secondValue);

      return direction === 'asc' ? result : result * -1;
    });
  });

  readonly paginatedCourses = computed(() => {
    const startIndex = (this.page() - 1) * this.pageSize();
    const endIndex = startIndex + this.pageSize();

    return this.sortedCourses().slice(startIndex, endIndex);
  });

  readonly pagination = computed<TablePagination>(() => ({
    page: this.page(),
    pageSize: this.pageSize(),
    totalItems: this.sortedCourses().length,
  }));

  readonly hasActiveFilters = computed(() => {
    return Boolean(this.searchTerm().trim() || this.selectedStatus());
  });

  ngOnInit(): void {
    this.loadCourses();
  }

  loadCourses(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.courseService
      .getCourses()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.loading.set(false)),
      )
      .subscribe({
        next: (courses) => {
          this.courses.set(courses);
          this.fixCurrentPage();
        },
        error: () => {
          this.courses.set([]);
          this.errorMessage.set('Something went wrong while loading courses.');
        },
      });
  }

  onSearchChange(value: string): void {
    this.searchTerm.set(value);
    this.page.set(1);
  }

  onStatusChange(value: string): void {
    this.selectedStatus.set(value as CourseStatus | '');
    this.page.set(1);
  }

  clearFilters(): void {
    this.searchTerm.set('');
    this.selectedStatus.set('');
    this.page.set(1);
  }

  onSortChange(key: TableColumnKey<Course>): void {
    if (this.sortKey() === key) {
      this.sortDirection.update((direction) => (direction === 'asc' ? 'desc' : 'asc'));
      return;
    }

    this.sortKey.set(key);
    this.sortDirection.set('asc');
    this.page.set(1);
  }

  onPageChange(event: TablePageChangeEvent): void {
    this.page.set(event.page);
    this.pageSize.set(event.pageSize);
  }

  onAddCourse(): void {
    void this.router.navigate(['/courses', 'add']);
  }

  onTableAction(event: TableActionEvent<Course>): void {
    if (event.action === 'view') {
      void this.router.navigate(['/courses', event.row.id]);
      return;
    }

    if (event.action === 'edit') {
      void this.router.navigate(['/courses', 'edit', event.row.id]);
      return;
    }

    if (event.action === 'delete') {
      this.courseToDelete.set(event.row);
      this.isDeleteModalVisible.set(true);
    }
  }

  confirmDelete(): void {
    const selectedCourse = this.courseToDelete();

    if (!selectedCourse || this.deleting()) {
      return;
    }

    this.deleting.set(true);

    this.courseService
      .deleteCourse(selectedCourse.id)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.deleting.set(false)),
      )
      .subscribe({
        next: () => {
          this.courses.update((courses) =>
            courses.filter((course) => course.id !== selectedCourse.id),
          );

          this.isDeleteModalVisible.set(false);
          this.courseToDelete.set(null);

          this.fixCurrentPage();

          this.toastService.success('Course deleted successfully.');
        },
        error: () => {
          this.toastService.error('Failed to delete course.');
        },
      });
  }

  cancelDelete(): void {
    if (this.deleting()) {
      return;
    }

    this.isDeleteModalVisible.set(false);
    this.courseToDelete.set(null);
  }

  private compareValues(firstValue: unknown, secondValue: unknown): number {
    if (typeof firstValue === 'number' && typeof secondValue === 'number') {
      return firstValue - secondValue;
    }

    return String(firstValue).localeCompare(String(secondValue), undefined, {
      numeric: true,
      sensitivity: 'base',
    });
  }

  private fixCurrentPage(): void {
    const totalPages = Math.ceil(this.sortedCourses().length / this.pageSize());
    const safeTotalPages = Math.max(totalPages, 1);

    if (this.page() > safeTotalPages) {
      this.page.set(safeTotalPages);
    }
  }
}
