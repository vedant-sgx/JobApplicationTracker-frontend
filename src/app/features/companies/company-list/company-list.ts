import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // ✅ Needed for *ngFor
import { RouterLink } from '@angular/router';
import { CompanyService } from '../../../services/company';
import { Company } from '../../../models/company';

@Component({
  selector: 'app-company-list',
  templateUrl: './company-list.html',
  styleUrls: ['./company-list.css'],
  standalone: true,
  imports: [CommonModule] // ✅ Added CommonModule here
})
export class CompanyList implements OnInit {
  companies: Company[] = [];

  constructor(private companyService: CompanyService) {}

  ngOnInit() {
    this.companyService.getAll().subscribe((data) => this.companies = data);
  }
}
