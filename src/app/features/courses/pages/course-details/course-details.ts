import { CommonModule } from '@angular/common';
import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { finalize } from 'rxjs';
import { CourseStatusBadge } from '../../components/course-status-badge/course-status-badge';
import { Course } from '../../models/course.model';
import { CourseService } from '../../services/course';
import { PageLoader } from '../../../../shared/components/page-loader/page-loader';
import { ErrorState } from '../../../../shared/components/error-state/error-state';

@Component({
  selector: 'app-course-details',
  standalone: true,
  imports: [CommonModule, CourseStatusBadge, PageLoader, ErrorState],
  templateUrl: './course-details.html',
  styleUrl: './course-details.scss',
})
export class CourseDetails implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly courseService = inject(CourseService);

  readonly course = signal<Course | null>(null);
  readonly courseId = signal<string | null>(null);
  readonly loading = signal<boolean>(false);
  readonly errorMessage = signal<string>('');

  readonly hasCourse = computed(() => this.course() !== null);

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      this.errorMessage.set('Course id is missing.');
      return;
    }

    this.courseId.set(id);
    this.loadCourse(id);
  }

  loadCourse(id: string): void {
    this.loading.set(true);
    this.errorMessage.set('');
    this.course.set(null);

    this.courseService
      .getCourseById(id)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.loading.set(false)),
      )
      .subscribe({
        next: (course) => {
          this.course.set(course);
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

  onBack(): void {
    void this.router.navigate(['/courses']);
  }

  onEdit(): void {
    const selectedCourse = this.course();

    if (!selectedCourse) {
      return;
    }

    void this.router.navigate(['/courses', 'edit', selectedCourse.id]);
  }
}
