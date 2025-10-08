import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // ✅ for *ngFor
import { RouterLink } from '@angular/router';
import { ApplicationService } from '../../../services/application';
import { Application } from '../../../models/application';

@Component({
  selector: 'app-application-list',
  templateUrl: './application-list.html',
  styleUrls: ['./application-list.css'],
  standalone: true,
  imports: [CommonModule, RouterLink]
})
export class ApplicationList implements OnInit {
  applications: Application[] = [];

  constructor(private applicationService: ApplicationService) {}

  ngOnInit() {
    this.applicationService.getAll().subscribe((data) => {
      this.applications = data;
    });
  }

  // Optional helper to show company name if you have mapping
  getCompanyName(app: Application) {
    // Replace this with your logic if you have a company list
    return (app as any).companyName || app.companyId;
  }
}
