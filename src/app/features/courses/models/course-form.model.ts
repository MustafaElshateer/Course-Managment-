import { FormControl } from '@angular/forms';
import { CourseStatus } from './course.model';

export interface CourseFormControls {
  courseName: FormControl<string>;
  instructorName: FormControl<string>;
  category: FormControl<string>;
  duration: FormControl<number>;
  price: FormControl<number>;
  status: FormControl<CourseStatus>;
  description: FormControl<string>;
}