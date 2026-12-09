export class Person {
  name: string;
  age: number;
  description: string = '';
  job: string;

  constructor(
    name: string, age: number, job: 'FE Dev',
  ) {
    this.name = name;
    this.age = age;
    this.job = job;
  }
}

export class Box<T> {
  value: T;

  constructor(
    value: T,
  ) {
    this.value = value
  }
}
