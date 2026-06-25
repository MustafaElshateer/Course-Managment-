import { Component, Input } from '@angular/core';
import { CourseStatus } from '../../models/course.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-course-status-badge',
  imports: [CommonModule],
  templateUrl: './course-status-badge.html',
  styleUrl: './course-status-badge.scss',
})
export class CourseStatusBadge {
  @Input({ required: true }) status!: CourseStatus;

  get statusClass(): string {
    if (this.status === 'Active') {
      return 'bg-green-100 text-green-700';
    }

    if (this.status === 'Draft') {
      return 'bg-yellow-100 text-yellow-700';
    }

    return 'bg-gray-100 text-gray-700';
  }
}
