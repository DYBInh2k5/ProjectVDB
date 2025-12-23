import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ItemNode } from './item-node';

describe('ItemNode', () => {
  let component: ItemNode;
  let fixture: ComponentFixture<ItemNode>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ItemNode]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ItemNode);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
