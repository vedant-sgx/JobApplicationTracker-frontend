import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InterviewNotes } from './interview-notes';

describe('InterviewNotes', () => {
  let component: InterviewNotes;
  let fixture: ComponentFixture<InterviewNotes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InterviewNotes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InterviewNotes);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
