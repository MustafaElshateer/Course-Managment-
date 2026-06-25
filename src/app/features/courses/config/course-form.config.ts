import { CourseStatus } from '../models/course.model';

export const COURSE_STATUSES: CourseStatus[] = ['Active', 'Draft', 'Archived'];

export const COURSE_CATEGORIES: string[] = ['Frontend', 'Backend', 'Design', 'Mobile', 'DevOps'];

export const COURSE_DESCRIPTION_MAX_LENGTH = 500;

export const COURSE_NAME_MIN_LENGTH = 3;

export const COURSE_FORM_ERROR_MESSAGES = {
  courseName: {
    required: 'Course name is required.',
    minlength: 'Course name must be at least 3 characters.',
  },
  instructorName: {
    required: 'Instructor name is required.',
  },
  category: {
    required: 'Category is required.',
  },
  duration: {
    required: 'Duration is required.',
    min: 'Duration must be greater than 0.',
  },
  price: {
    required: 'Price is required.',
    min: 'Price cannot be less than 0.',
  },
  status: {
    required: 'Status is required.',
  },
  description: {
    maxlength: 'Description cannot exceed 500 characters.',
  },
} as const;
