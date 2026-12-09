import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AuditViewerComponent } from './audit-viewer';

describe('AuditViewerComponent', () => {
  let component: AuditViewerComponent;
  let fixture: ComponentFixture<AuditViewerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuditViewerComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AuditViewerComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
