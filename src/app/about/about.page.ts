import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IonicModule } from '@ionic/angular'; 

@Component({
  selector: 'app-about',
  templateUrl: './about.page.html',
  styleUrls: ['./about.page.scss'],
  standalone: true, 
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IonicModule]

})
export class AboutPage {
  cartCount = 0;
}

