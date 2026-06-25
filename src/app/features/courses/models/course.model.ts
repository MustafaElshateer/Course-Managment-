export type CourseStatus = 'Active' | 'Draft' | 'Archived';

export interface Course extends Record<string, unknown> {
  id: string;
  courseName: string;
  instructorName: string;
  category: string;
  duration: number;
  price: number;
  status: CourseStatus;
  createdDate: string;
  description?: string;
}

export interface CourseFormValue {
  courseName: string;
  instructorName: string;
  category: string;
  duration: number;
  price: number;
  status: CourseStatus;
  description: string;
}

export interface CreateCourseRequest extends CourseFormValue {
  id: string;
  createdDate: string;
}

export type UpdateCourseRequest = Partial<CourseFormValue>;
