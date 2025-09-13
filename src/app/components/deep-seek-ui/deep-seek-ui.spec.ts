import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeepSeekUi } from './deep-seek-ui';

describe('DeepSeekUi', () => {
  let component: DeepSeekUi;
  let fixture: ComponentFixture<DeepSeekUi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeepSeekUi]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeepSeekUi);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
