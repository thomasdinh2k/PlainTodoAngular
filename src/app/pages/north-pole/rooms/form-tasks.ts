import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface FormTask {
  api: string;
  /** What the tests look for, when the task adds something new. */
  names?: string;
  title: string;
  goal: string;
  checks: string[];
  hint: string;
}

/** The list of typed reactive forms exercises. The starter code is in ToyOrder. */
@Component({
  selector: 'app-form-tasks',
  imports: [RouterLink],
  templateUrl: './form-tasks.html',
  styleUrl: './rooms.css',
})
export class FormTasks {
  protected readonly tasks: readonly FormTask[] = [
    {
      api: 'FormGroup, FormControl',
      title: 'Let the compiler find the bugs',
      goal: 'The summary says "undefined", and "Add one more" turns 1 into 11. Do not fix these bugs yet. First replace the Untyped classes with the typed ones, and read the compiler errors.',
      checks: [
        'Before you fix anything, the build shows an error for each of the two bugs.',
        'The summary shows the quantity, and "Add one more" turns 1 into 2.',
        'No "Untyped" and no "any" is left in the file.',
      ],
      hint: 'Remove the "Untyped" prefix and let Angular infer the types from the initial values. Hover over "form" in your editor to see the result. Quantity can also be null: decide what "add one" means then.',
    },
    {
      api: 'nonNullable',
      title: 'Reset without nulls',
      goal: 'Reset fills the form with null. Make it go back to the initial values.',
      checks: [
        'Change every field, then click Reset: Kevin, Wooden train and 1 come back.',
        'Hover over the childName control: its type is FormControl<string>, without null.',
        'The null check from task 1 is no longer required by the compiler.',
      ],
      hint: 'It is an option of FormControl, next to validators. Then empty the quantity box and look at the summary: the value is null at runtime, although the type says number. Types describe your code, not what the browser puts in an input.',
    },
    {
      api: 'FormControl<T | null>',
      names: 'a control "delivery" with the values "chimney" and "door", and radio buttons with the labels "Chimney" and "Door".',
      title: 'Choose how to deliver',
      goal: 'Add a required "delivery" control with radio buttons for chimney and door. Nothing is selected at the start.',
      checks: [
        'The Send button is disabled until you choose one.',
        'setValue("chimney") compiles, and setValue("window") does not.',
        'Reset clears the choice.',
      ],
      hint: 'Try new FormControl(null) first and hover over it: the inferred type is too narrow. Give the type yourself, with a union of the two strings and null.',
    },
    {
      api: 'getRawValue()',
      title: 'Find the missing order number',
      goal: 'The elves never receive the order number. Write an OrderData interface, change lastOrder to signal<OrderData | null>, and send a complete order.',
      checks: [
        'With form.value, the build fails. You can explain why.',
        'After the fix, "The elves received" shows orderNumber.',
        'You did not use a cast (as) or a non-null assertion (!).',
      ],
      hint: 'Disabled controls are not in form.value, so its type is a Partial. Delivery can be null in the type too, so allow that in OrderData or check it before you send.',
    },
    {
      api: 'FormArray',
      names: 'a control "wishes", a button "Add wish", and data-testid="wishes" on the element around the inputs and their "Remove" buttons.',
      title: 'Add extra wishes',
      goal: 'Let the child add any number of extra wishes. Each wish is one text input with a Remove button.',
      checks: [
        'Add three wishes and remove the second one: the other two keep their text.',
        'The extra wishes are in the order that the elves receive, as string[].',
        'Pushing a FormControl<number> does not compile.',
      ],
      hint: 'Use push, removeAt and controls. In the template, set formArrayName on a wrapper and bind each input with [formControl]. Track the control itself, not $index. Then check what Reset does with the extra rows.',
    },
    {
      api: 'optional controls',
      names: 'a control "giftMessage", a checkbox with the label "Add a gift message", and a text input with the label "Message".',
      title: 'Add a gift message only when needed',
      goal: 'Add a checkbox "Add a gift message". When it is on, the form has a giftMessage control. When it is off, the control does not exist.',
      checks: [
        'Checkbox off: the elves receive no giftMessage key at all.',
        'removeControl("giftMessage") compiles, and removeControl("childName") does not.',
        'The template handles the case where the control is missing.',
      ],
      hint: 'Write an interface for the controls (not the values), mark giftMessage with "?", and pass it to FormGroup<...>. The checkbox does not have to be part of the form.',
    },
    {
      api: 'FormRecord',
      names: 'a control "carrots", an input with the label "Reindeer name", a button "Add reindeer", and data-testid="carrots" on the element around the number inputs and their "Remove" buttons.',
      title: 'Feed the reindeer',
      goal: 'Add a "carrots" section. The user types a reindeer name, clicks Add, and gets a number input for that reindeer.',
      checks: [
        'Add Rudolph and Dasher: the elves receive { "Rudolph": 1, "Dasher": 1 } under carrots.',
        'You can remove a reindeer. An empty or duplicate name adds nothing.',
        'Adding a FormControl<string> does not compile.',
      ],
      hint: 'You do not know the keys in advance, but every value has the same type. That is the difference from FormGroup. Use addControl, removeControl and contains, and the keyvalue pipe to loop over controls.',
    },
    {
      api: 'NonNullableFormBuilder',
      title: 'Clean up',
      goal: 'Build the same form with NonNullableFormBuilder, so you do not repeat nonNullable: true.',
      checks: [
        'No "nonNullable: true" is left in the file.',
        'Everything from tasks 1 to 7 still works.',
        'The delivery control still allows null.',
      ],
      hint: 'Inject NonNullableFormBuilder. It has group, control, array and record.',
    },
    {
      api: 'Bonus',
      names: 'a public hasUnsavedChanges() on ToyOrder, and a question asked with confirm().',
      title: 'Guard the order',
      goal: 'Ask the user to confirm before they leave with an unsent order. Reuse unsavedChangesGuard for both the letter and the order.',
      checks: [
        'Change a field, then click another room: a question appears.',
        'Send the order, then leave: no question.',
        'The letter page still works as before.',
      ],
      hint: 'The guard only accepts WriteLetter now. It only needs a hasUnsavedChanges() method, so give it an interface with that method. For the form, look at dirty and markAsPristine. Remember that addOne uses setValue, which does not make a control dirty.',
    },
  ];
}
