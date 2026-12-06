import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NgxAuditChangeViewer } from './ngx-audit-change-viewer';

describe('NgxAuditChangeViewer', () => {
  let component: NgxAuditChangeViewer;
  let fixture: ComponentFixture<NgxAuditChangeViewer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgxAuditChangeViewer],
    }).compileComponents();

    fixture = TestBed.createComponent(NgxAuditChangeViewer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
