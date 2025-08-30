import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {
userID!:string;
constructor(private route:ActivatedRoute){}

ngOnInit():void{
  this.userID=this.route.snapshot.paramMap.get('id')!;
}
}
