import { Component } from '@angular/core';
import {MatButton , MatIconButton} from '@angular/material/button'
import {MatIcon} from '@angular/material/icon';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-header-action',
  imports : [MatButton , MatIconButton , MatIcon , RouterLink],
  standalone: true,
  template: `


    <div class="flex items-center gap-2">
      <button matIconButton routerLink="/wishlist">
        <mat-icon>favorite</mat-icon>
      </button>

      <button matIconButton>
        <mat-icon>shopping_cart</mat-icon>
      </button>

      <button matButton>
        sign in
      </button>
      <button matButton="filled">
        sign out
      </button>
    </div>
  `,
  styles: ``,
})
export class HeaderAction {

}
