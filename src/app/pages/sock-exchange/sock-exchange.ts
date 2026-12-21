import { Component, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

interface Sock {
  name: string;
  bio: string;
  price: number;
  color: string;
  stripe: string;
  pattern: 'stripes' | 'dots' | 'plain';
}

@Component({
  selector: 'app-sock-exchange',
  imports: [NgTemplateOutlet],
  templateUrl: './sock-exchange.html',
  styleUrl: './sock-exchange.css',
})
export class SockExchange {
  protected readonly socks: Sock[] = [
    { name: 'Gerald', bio: 'Argyle-adjacent. Left foot. Emotionally unavailable.', price: 12, color: '#7c6cf2', stripe: '#c9c2ff', pattern: 'stripes' },
    { name: 'Penelope', bio: 'Polka dots. Escaped a washing machine in 2019.', price: 40, color: '#f27c9b', stripe: '#ffe0e8', pattern: 'dots' },
    { name: 'The Void', bio: 'Pure black. Its partner has never been seen.', price: 999, color: '#22223a', stripe: '#44446a', pattern: 'plain' },
    { name: 'Sir Toesworth', bio: 'Has a hole at the big toe. Calls it "ventilation".', price: 3, color: '#f2b84b', stripe: '#fff1c9', pattern: 'stripes' },
    { name: 'Moss', bio: 'Wool. Smells faintly of a forest and regret.', price: 27, color: '#4caf82', stripe: '#d3f5e4', pattern: 'dots' },
    { name: 'Static Steve', bio: 'Clings to every towel. Refuses to explain why.', price: 8, color: '#4b9ef2', stripe: '#d6ebff', pattern: 'plain' },
  ];

  protected readonly stats = [
    { value: '1.2M', label: 'socks lost daily' },
    { value: '0', label: 'pairs reunited' },
    { value: '∞', label: 'dryer dimensions' },
  ];

  protected readonly adopted = signal<Sock | null>(null);

  protected adopt(sock?: Sock): void {
    this.adopted.set(sock ?? this.socks[Math.floor(Math.random() * this.socks.length)]);
  }
}
