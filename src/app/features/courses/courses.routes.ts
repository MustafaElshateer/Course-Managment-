import { Routes } from '@angular/router';
import { CourseList } from './pages/course-list/course-list';
import { CourseForm } from './pages/course-form/course-form';
import { CourseDetails } from './pages/course-details/course-details';
import { unsavedChangesGuard } from '../../core/guards/unsaved-changes.guard';

export const COURSES_ROUTES: Routes = [
  {
    path: '',
    component: CourseList,
  },
  {
    path: 'add',
    component: CourseForm,
    canDeactivate: [unsavedChangesGuard],
  },
  {
    path: 'edit/:id',
    component: CourseForm,
    canDeactivate: [unsavedChangesGuard],
  },
  {
    path: ':id',
    component: CourseDetails,
  },
];
