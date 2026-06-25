import { CommonModule } from '@angular/common';
import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { finalize } from 'rxjs';

import { ErrorState } from '../../../../shared/components/error-state/error-state';
import { PageLoader } from '../../../../shared/components/page-loader/page-loader';
import { CanComponentDeactivate } from '../../../../shared/models/can-deactivate.model';
import { ToastService } from '../../../../shared/service/toast.service';

import {
  COURSE_CATEGORIES,
  COURSE_DESCRIPTION_MAX_LENGTH,
  COURSE_FORM_ERROR_MESSAGES,
  COURSE_NAME_MIN_LENGTH,
  COURSE_STATUSES,
} from '../../config/course-form.config';
import { CourseFormControls } from '../../models/course-form.model';
import { Course, CourseFormValue, CourseStatus } from '../../models/course.model';
import { CourseService } from '../../services/course';

@Component({
  selector: 'app-course-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, PageLoader, ErrorState],
  templateUrl: './course-form.html',
  styleUrl: './course-form.scss',
})
export class CourseForm implements OnInit, CanComponentDeactivate {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly courseService = inject(CourseService);
  private readonly toastService = inject(ToastService);

  readonly courseStatuses = COURSE_STATUSES;
  readonly courseCategories = COURSE_CATEGORIES;
  readonly errorMessages = COURSE_FORM_ERROR_MESSAGES;
  readonly descriptionMaxLength = COURSE_DESCRIPTION_MAX_LENGTH;

  readonly loading = signal<boolean>(false);
  readonly saving = signal<boolean>(false);
  readonly errorMessage = signal<string>('');
  readonly courseId = signal<string | null>(null);
  readonly submitted = signal<boolean>(false);
  readonly originalFormValue = signal<CourseFormValue | null>(null);

  readonly isEditMode = computed(() => this.courseId() !== null);

  readonly pageTitle = computed(() => (this.isEditMode() ? 'Edit Course' : 'Add Course'));

  readonly submitButtonText = computed(() =>
    this.isEditMode() ? 'Update Course' : 'Create Course',
  );

  readonly form = this.fb.nonNullable.group<CourseFormControls>({
    courseName: this.fb.nonNullable.control('', [
      Validators.required,
      Validators.minLength(COURSE_NAME_MIN_LENGTH),
    ]),
    instructorName: this.fb.nonNullable.control('', [Validators.required]),
    category: this.fb.nonNullable.control('', [Validators.required]),
    duration: this.fb.nonNullable.control(1, [Validators.required, Validators.min(1)]),
    price: this.fb.nonNullable.control(0, [Validators.required, Validators.min(0)]),
    status: this.fb.nonNullable.control<CourseStatus>('Active', [Validators.required]),
    description: this.fb.nonNullable.control('', [
      Validators.maxLength(COURSE_DESCRIPTION_MAX_LENGTH),
    ]),
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    this.courseId.set(id);

    if (id) {
      this.loadCourse(id);
    }
  }

  canDeactivate(): boolean {
    if (this.submitted()) {
      return true;
    }

    if (this.form.pristine) {
      return true;
    }

    return confirm('You have unsaved changes. Are you sure you want to leave?');
  }

  loadCourse(id: string): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.courseService
      .getCourseById(id)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.loading.set(false)),
      )
      .subscribe({
        next: (course) => {
          this.patchForm(course);
        },
        error: () => {
          this.errorMessage.set('Failed to load course details.');
        },
      });
  }

  reloadCourse(): void {
    const id = this.courseId();

    if (!id) {
      return;
    }

    this.loadCourse(id);
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const formValue: CourseFormValue = this.form.getRawValue();

    if (this.isEditMode()) {
      this.updateCourse(formValue);
      return;
    }

    this.createCourse(formValue);
  }

  isSubmitDisabled(): boolean {
    return this.saving() || this.loading() || this.form.invalid || !this.hasFormChanges();
  }

  createCourse(formValue: CourseFormValue): void {
    this.saving.set(true);

    this.courseService
      .createCourse(formValue)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.saving.set(false)),
      )
      .subscribe({
        next: () => {
          this.submitted.set(true);
          this.toastService.success('Course created successfully.');
          this.navigateToCourses();
        },
        error: () => {
          this.toastService.error('Failed to create course.');
        },
      });
  }

  updateCourse(formValue: CourseFormValue): void {
    const id = this.courseId();

    if (!id) {
      this.toastService.error('Course id is missing.');
      return;
    }

    this.saving.set(true);

    this.courseService
      .updateCourse(id, formValue)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.saving.set(false)),
      )
      .subscribe({
        next: () => {
          this.submitted.set(true);
          this.toastService.success('Course updated successfully.');
          this.navigateToCourses();
        },
        error: () => {
          this.toastService.error('Failed to update course.');
        },
      });
  }

  onCancel(): void {
    this.navigateToCourses();
  }

  private patchForm(course: Course): void {
    const formValue: CourseFormValue = {
      courseName: course.courseName,
      instructorName: course.instructorName,
      category: course.category,
      duration: course.duration,
      price: course.price,
      status: course.status,
      description: course.description ?? '',
    };

    this.form.patchValue(formValue);

    this.originalFormValue.set(formValue);
    this.form.markAsPristine();
  }
  private hasFormChanges(): boolean {
    const originalValue = this.originalFormValue();

    if (!this.isEditMode()) {
      return this.form.dirty;
    }

    if (!originalValue) {
      return false;
    }

    const currentValue = this.form.getRawValue();

    return JSON.stringify(currentValue) !== JSON.stringify(originalValue);
  }
  private navigateToCourses(): void {
    void this.router.navigate(['/courses']);
  }

  get courseName() {
    return this.form.controls.courseName;
  }

  get instructorName() {
    return this.form.controls.instructorName;
  }

  get category() {
    return this.form.controls.category;
  }

  get duration() {
    return this.form.controls.duration;
  }

  get price() {
    return this.form.controls.price;
  }

  get status() {
    return this.form.controls.status;
  }

  get description() {
    return this.form.controls.description;
  }
}
