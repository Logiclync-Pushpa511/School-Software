import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Dream Land School';

  stats = [
    { value: '1200+', label: 'Students' },
    { value: '45+', label: 'Teachers' },
    { value: '25+', label: 'Courses' },
    { value: '98%', label: 'Success Rate' }
  ];

  teachers = [
    { name: 'Ms. Sita Sharma', subject: 'Science', role: 'Head of Science' },
    { name: 'Mr. Ramesh Thapa', subject: 'Management', role: 'Business Studies Lead' },
    { name: 'Mrs. Anjali K.C.', subject: 'Languages', role: 'Primary Coordinator' }
  ];

  courses = [
    {
      name: 'Science Stream',
      description: 'Focused on 10+2, Bachelor, and Masters pathways in science.',
      levels: ['10+2: Physics, Chemistry, Biology', 'Bachelor: BSc Programs', 'Masters: MSc Programs']
    },
    {
      name: 'Management Stream',
      description: 'Practical business education for leadership and entrepreneurship.',
      levels: ['10+2: Business Studies', 'Bachelor: BBA, BBS, BSW', 'Masters: MBS']
    }
  ];
}
