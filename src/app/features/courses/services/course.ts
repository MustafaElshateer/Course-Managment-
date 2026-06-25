import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, switchMap } from 'rxjs';
import { environment } from '../../../../environments/environment';
import {
  Course,
  CourseFormValue,
  CreateCourseRequest,
  UpdateCourseRequest,
} from '../models/course.model';

@Injectable({
  providedIn: 'root',
})
export class CourseService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/courses`;

  getCourses(): Observable<Course[]> {
    return this.http.get<Course[]>(this.apiUrl);
  }

  getCourseById(id: string): Observable<Course> {
    return this.http.get<Course>(`${this.apiUrl}/${id}`);
  }

  createCourse(formValue: CourseFormValue): Observable<Course> {
    return this.getCourses().pipe(
      switchMap((courses) => {
        const payload: CreateCourseRequest = {
          id: this.generateNextId(courses),
          ...formValue,
          createdDate: this.getTodayDate(),
        };

        return this.http.post<Course>(this.apiUrl, payload);
      }),
    );
  }

  private generateNextId(courses: Course[]): string {
    const maxId = courses.reduce((max, course) => {
      const numericId = Number(course.id);

      return Number.isNaN(numericId) ? max : Math.max(max, numericId);
    }, 0);

    return String(maxId + 1);
  }

  updateCourse(id: string, payload: UpdateCourseRequest): Observable<Course> {
    return this.http.patch<Course>(`${this.apiUrl}/${id}`, payload);
  }

  deleteCourse(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  private getTodayDate(): string {
    return new Date().toISOString().split('T')[0];
  }
}
