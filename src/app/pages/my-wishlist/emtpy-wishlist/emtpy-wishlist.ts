import { Component } from '@angular/core';
import { MatIcon } from "@angular/material/icon";
import { MatAnchor } from "@angular/material/button";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-emtpy-wishlist',
  imports: [MatIcon, MatAnchor, RouterLink],
  templateUrl: './emtpy-wishlist.html',
  styleUrl: './emtpy-wishlist.scss',
})
export class EmtpyWishlist {

}
