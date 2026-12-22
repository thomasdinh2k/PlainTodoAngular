import { Component } from '@angular/core';

interface GuardTask {
  guard: string;
  title: string;
  goal: string;
  checks: string[];
  hint: string;
}

/** First room: the list of route guard exercises. */
@Component({
  selector: 'app-guard-tasks',
  templateUrl: './guard-tasks.html',
  styleUrl: './rooms.css',
})
export class GuardTasks {
  protected readonly tasks: readonly GuardTask[] = [
    {
      guard: 'CanActivate',
      title: 'Lock the workshop',
      goal: 'Only elves and Santa may enter the workshop. Send visitors back to this page.',
      checks: [
        'Visitor: clicking Workshop brings you back here.',
        'Visitor: typing /north-pole/workshop in the address bar also brings you back here.',
        'Elf and Santa: the workshop opens.',
      ],
      hint: 'A guard can return true, false, or a UrlTree (a parsed URL to redirect to). Try false first with the typed URL, and see why a redirect is better.',
    },
    {
      guard: 'CanDeactivate',
      title: 'Save the letter',
      goal: 'Ask the user to confirm before they leave the letter page with unsaved text.',
      checks: [
        'Type some text, then click another room: a question appears.',
        'Cancel: you stay, and the text is still there.',
        'Save first, then leave: no question.',
      ],
      hint: 'This guard gets the component as its first argument. WriteLetter already has a public hasUnsavedChanges signal.',
    },
    {
      guard: 'CanActivateChild',
      title: 'Protect the secret files',
      goal: 'Anyone may open the office, but only Santa may open the files inside it. Use one guard for both files.',
      checks: [
        'Elf: the office opens, but both files are blocked.',
        'Santa: both files open.',
        'The guard is written once in the routes, on the parent route.',
      ],
      hint: 'What changes if you put canActivate on the parent instead? Try both and compare.',
    },
    {
      guard: 'CanMatch',
      title: 'One URL, two pages',
      goal: 'Show the open gift only on Christmas Day. On other days, show the wrapped gift at the same URL.',
      checks: [
        'Checkbox off: /north-pole/gift shows the wrapped gift.',
        'Checkbox on: the same URL shows the open gift.',
        'Leave the gift page and come back after you change the checkbox. Guards only run during a navigation.',
      ],
      hint: 'The routes file already has two routes with the path "gift". When canMatch returns false, the router skips that route and tries the next one.',
    },
    {
      guard: 'Bonus',
      title: 'Remember where the visitor wanted to go',
      goal: 'When the workshop guard blocks a visitor, redirect to /north-pole?from=/north-pole/workshop and show a message here.',
      checks: [
        'The blocked URL is in the query params.',
        'This page reads it and says which room was blocked.',
      ],
      hint: 'You know query params already. The second argument of the guard has the URL that the user asked for.',
    },
  ];
}
