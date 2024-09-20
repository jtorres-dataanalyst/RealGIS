import { ViewContainerRef } from '@angular/core';
import { WidgetDirective } from './directive-widget.directive';

describe('WidgetDirective', () => {
  let viewContainerRef: ViewContainerRef;

  beforeEach(() => {
    viewContainerRef = {} as ViewContainerRef;
  });

  it('should create an instance', () => {
    const directive = new WidgetDirective(viewContainerRef);
    expect(directive).toBeTruthy();
  });
});