export class QuestionBase<T> {
  value: T | undefined;
  key: string;
  label: string;
  required: boolean;
  order: number;
  controlType: string;
  type: string;
  placeholder: string;
  options: { key: string; value: string }[]

  constructor(
    options: {
      value?: T;
      key?: string;
      label?: string;
      required?: boolean;
      order?: number
      controlType?: string;
      type?: string
      placeholder?: string;
      options?: { key: string; value: string }[]
    }
  ) {
    this.value = options.value;
    this.key = options.key || '';
    this.label = options.label || '';
    this.required = options.required ?? false;
    this.order = options.order === undefined ? 1 : options.order
    this.controlType = options.controlType || '';
    this.type = options.type || '';
    this.options = options.options || [];
    this.placeholder = options.placeholder ?? `Please enter ${this.label}`
  }
}

export class TextBoxQuestions extends QuestionBase<string> {
  override controlType = 'textbox';
}

export class DropdownQuestions extends QuestionBase<string> {
  override controlType = 'dropdown';
}
