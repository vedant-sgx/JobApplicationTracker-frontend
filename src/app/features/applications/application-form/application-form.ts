import { Component } from '@angular/core';
import { ApplicationService } from '../../../services/application';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-application-form',
  templateUrl: './application-form.html',
  styleUrls: ['./application-form.css'],
  standalone: true,
  imports: [FormsModule]
})
export class ApplicationForm {
  position = '';
  companyId: number | null = null;
  status = '';

  constructor(private applicationService: ApplicationService, private router: Router) {}

  submit() {
    this.applicationService.create({
      position: this.position,
      companyId: this.companyId!,
      status: this.status,
      id: 0,
      userId: 0,
      appliedDate: ''
    }).subscribe(() => this.router.navigate(['/applications']));
  }
}
