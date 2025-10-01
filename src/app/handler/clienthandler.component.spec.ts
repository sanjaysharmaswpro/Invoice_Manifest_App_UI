import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClienthandlerComponent } from './clienthandler.component';

describe('ClienthandlerComponent', () => {
  let component: ClienthandlerComponent;
  let fixture: ComponentFixture<ClienthandlerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClienthandlerComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClienthandlerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
