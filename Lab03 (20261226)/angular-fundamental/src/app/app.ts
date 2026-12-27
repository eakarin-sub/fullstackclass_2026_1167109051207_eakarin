import { Component, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-history-list',
  template: `
    <section class="history-panel">
      <h3>🧾 ประวัติการคำนวณ</h3>
      @if (history().length > 0) {
        <ul class="history-list">
          @for (item of history(); track $index) {
            <li class="history-item">{{ item }}</li>
          }
        </ul>
      } @else {
        <p class="empty-history">ยังไม่มีประวัติการคำนวณ</p>
      }
    </section>
  `,
})
export class HistoryList {
  history = input<string[]>([]);
}

@Component({
  imports: [FormsModule, HistoryList],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('angular-fundamental');

  num1 = '';
  operator = '';
  num2 = '';
  error = '';
  history: string[] = [];

  calculate() {
    this.error = '';
    const a = parseFloat(this.num1);
    const b = parseFloat(this.num2);
    const op = this.operator.trim();

    if (isNaN(a) || isNaN(b)) {
      this.error = 'กรุณากรอกตัวเลขให้ครบทั้ง 2 ช่อง';
      return;
    }

    let result: number;
    switch (op) {
      case '+':
        result = a + b;
        break;
      case '-':
        result = a - b;
        break;
      case '*':
        result = a * b;
        break;
      case '/':
        if (b === 0) {
          this.error = 'ไม่สามารถหารด้วย 0 ได้';
          return;
        }
        result = a / b;
        break;
      default:
        this.error = 'กรุณากรอก Operator ให้ถูกต้อง (+, -, *, /)';
        return;
    }

    this.history = [...this.history, `${a} ${op} ${b} = ${result}`];
  }
}
