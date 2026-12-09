import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuthGuardsTs } from './auth-guards.ts';

describe('AuthGuardsTs', () => {
  let component: AuthGuardsTs;
  let fixture: ComponentFixture<AuthGuardsTs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuthGuardsTs],
    }).compileComponents();

    fixture = TestBed.createComponent(AuthGuardsTs);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
