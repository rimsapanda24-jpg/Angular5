import { Component } from '@angular/core';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [],
  template: `<h2>Available Courses: Angular, TypeScript, Web Dev</h2>`,
  styles: `h2 { color: #00bcd4; }`
})
export class CoursesComponent {}