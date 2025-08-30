import { CommonModule } from '@angular/common';
import { Component, ViewChild, viewChild, ViewContainerRef } from '@angular/core';

@Component({
  selector: 'app-dyimple',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dyimple.component.html',
  styleUrl: './dyimple.component.css'
})
export class DyimpleComponent {
@ViewChild('container',{read:ViewContainerRef,static:true})
container!:ViewContainerRef;

async loadComponent(){
  this.container.clear()

  const {DycreationComponent}=await import('../dycreation/dycreation.component')

  this.container.createComponent(DycreationComponent)
}
}
