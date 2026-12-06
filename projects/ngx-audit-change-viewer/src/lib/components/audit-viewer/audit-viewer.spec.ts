import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AuditViewer } from './audit-viewer';

describe('AuditViewer', () => {
  let component: AuditViewer;
  let fixture: ComponentFixture<AuditViewer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuditViewer],
    }).compileComponents();

    fixture = TestBed.createComponent(AuditViewer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
