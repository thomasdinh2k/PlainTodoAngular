import { Service } from '@angular/core';
import { DropdownQuestions, QuestionBase, TextBoxQuestions } from '../question-base';
import { of } from 'rxjs';

@Service()
export class QuestionService {
  getQuestions() {
    const questions: QuestionBase<string>[] = [
      new DropdownQuestions({
        key: 'favouriteAnimal',
        label: 'Favorite Animal',
        options: [
          { key: 'cat', value: 'Cat' },
          { key: 'dog', value: 'Dog' },
          { key: 'horse', value: 'Horse' },
          { key: 'capybara', value: 'Capybara' },
        ],
        placeholder: 'Select favourite animal',
        order: 4,
      }),
      new TextBoxQuestions({
        key: 'firstName',
        label: 'First Name',
        required: true,
        placeholder: 'eg: John',
        order: 1,
      }),
      new TextBoxQuestions({
        key: 'emailAddress',
        label: 'Email',
        type: 'email',
        order: 2,
        placeholder: 'eg: Doe',
        required: true,
      }),
      new TextBoxQuestions({
        key: 'favouriteFood',
        label: 'Favourite Food',
        required: false,
        placeholder: 'Banh da cua',
        order: 3,
      }),
    ];

    return of(questions.sort((a, b) => a.order - b.order));
  }
}
