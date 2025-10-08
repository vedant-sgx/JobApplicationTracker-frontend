import { Component, OnInit } from '@angular/core';
import { InterviewService } from '../../../services/interview';
import { Interview } from '../../../models/interview';

@Component({
  selector: 'app-interview-notes',
  templateUrl: './interview-notes.html',
  styleUrls: ['./interview-notes.css'],
  standalone: true
})
export class InterviewNotes implements OnInit {
  interviews: Interview[] = [];

  constructor(private interviewService: InterviewService) {}

  ngOnInit() {
    // ✅ Correct method name from InterviewService
    this.interviewService.getAllInterviews().subscribe(data => {
      this.interviews = data;
    });
  }
}
