import {
  DestroyRef,
  Directive,
  EmbeddedViewRef,
  inject,
  input,
  OnInit,
  TemplateRef,
  ViewContainerRef,
} from '@angular/core';
import { AbstractControl, ValidationErrors } from '@angular/forms';
import { distinctUntilChanged, startWith } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Directive({
  selector: '[appShowError]',
})
export class FormShowErrorsDirective implements OnInit {
  control = input<AbstractControl | null>(null, { alias: 'appShowError' });

  debugSrc = input<string | null>(null, { alias: 'appShowErrorDebugSrc' });

  private viewRef?: EmbeddedViewRef<{ $implicit: ValidationErrors | null }>;
  private destroyRef = inject(DestroyRef);
  private templateRef = inject(TemplateRef);
  private viewContainerRef = inject(ViewContainerRef);

  ngOnInit(): void {
    const ctrl = this.control();

    if (!ctrl) return;

    ctrl.events
      .pipe(startWith(null), takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        const formStatus = ctrl.status;
        const formErrors = ctrl.errors;
        const isTouchedOrDirty = ctrl.touched || ctrl.dirty;

        // (Level 2): create the view once, and update its errors after that
        if (formStatus === 'INVALID' && isTouchedOrDirty) {
          if (!this.viewRef) {
            if (this.debugSrc()) {
              console.log(`[DEBUG | View created | ${this.debugSrc()}]`);
            }

            this.viewRef = this.viewContainerRef.createEmbeddedView(this.templateRef, {
              $implicit: formErrors,
            });
          } else {
            if (this.debugSrc()) {
              console.log(`[DEBUG | Context status updated | ${this.debugSrc()}]`);
            }

            this.viewRef.context.$implicit = formErrors;
          }
        } else {
          if (!this.viewRef) {
            return;
          }
          if (this.debugSrc()) {
            console.log(`[DEBUG | View cleared | ${this.debugSrc()}]`);
          }

          this.viewRef = undefined;
          this.viewContainerRef.clear();
        }
      });
  }
}
