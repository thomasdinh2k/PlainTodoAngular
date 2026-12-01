import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-test-form-comp',
  styles: `
    .form-group {
      margin-block: 0.5rem;
    }
  `,
  template: `
    <form>
      <fieldset>
        <div class="form-group">
          <label for="firstName">First Name</label>
          <input type="text" class="form-control" required name="firstName"/>
        </div>

        <div class="form-group">
          <label>Last Name</label> <input type="text" class="form-control" />
        </div>
      </fieldset>

      <div class="form-group">
        <label>Email</label>
        <input type="email" class="form-control" />
      </div>
      <div class="form-group">
        <label>Password</label>
        <input type="password" class="form-control" />
      </div>

      <div class="form-group">
        <label>Language</label>
        <select class="form-control">
          <option value="">Please select a language</option>
          @for (lang of languages; track $index) {
            <option value="{{ lang.name }}">{{ lang.emoji }} | {{ lang.name }}</option>
          }
        </select>
      </div>

      <button>Press to submit</button>
    </form>
  `,
})
export class TestFormComp {
  readonly languages = [
    { name: 'English', emoji: '🇺🇸' },
    { name: 'Spanish', emoji: '🇪🇸' },
    { name: 'Chinese (Mandarin)', emoji: '🇨🇳' },
    { name: 'Hindi', emoji: '🇮🇳' },
    { name: 'Arabic', emoji: '🇸🇦' },
    { name: 'Portuguese', emoji: '🇧🇷' },
    { name: 'Bengali', emoji: '🇧🇩' },
    { name: 'Russian', emoji: '🇷🇺' },
    { name: 'Japanese', emoji: '🇯🇵' },
    { name: 'Punjabi', emoji: '🇵🇰' },
    { name: 'German', emoji: '🇩🇪' },
    { name: 'Korean', emoji: '🇰🇷' },
    { name: 'French', emoji: '🇫🇷' },
    { name: 'Turkish', emoji: '🇹🇷' },
    { name: 'Vietnamese', emoji: '🇻🇳' },
    { name: 'Italian', emoji: '🇮🇹' },
    { name: 'Thai', emoji: '🇹🇭' },
    { name: 'Persian', emoji: '🇮🇷' },
    { name: 'Polish', emoji: '🇵🇱' },
    { name: 'Ukrainian', emoji: '🇺🇦' },
    { name: 'Dutch', emoji: '🇳🇱' },
    { name: 'Greek', emoji: '🇬🇷' },
    { name: 'Swedish', emoji: '🇸🇪' },
    { name: 'Indonesian', emoji: '🇮🇩' },
    { name: 'Tagalog', emoji: '🇵🇭' },
  ];
}
