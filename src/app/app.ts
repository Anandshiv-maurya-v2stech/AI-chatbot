import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DeepSeekUi } from "./components/deep-seek-ui/deep-seek-ui";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DeepSeekUi],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('DeepSeek-V3-ai');
}
