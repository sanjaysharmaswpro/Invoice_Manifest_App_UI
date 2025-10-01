import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { filter } from 'rxjs';
import { NgModule } from '@angular/core';
import { routes } from '../../app.routes'; // Import routes from app.routes.ts
import { CommonModule } from '@angular/common';
import { AdminService } from '../../Service/admin.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})

export class HeaderComponent implements OnInit {
  userName: any;
  channeltype: any;
  userinitials: any;
  roles: string[] = [];
  constructor(private router: Router, private adminservice: AdminService, private toastr: ToastrService, private spinner: NgxSpinnerService, @Inject(PLATFORM_ID) private platformId: string) { }


  ngOnInit(): void {

    this.userName = localStorage.getItem('username');
    this.userinitials = this.userName.charAt(0).toUpperCase();
    this.roles = JSON.parse(localStorage.getItem('roles') || '[]');
    this.channeltype = localStorage.getItem('channeltype');

  }
  hasRole(role: string): boolean {
    return this.roles.includes(role);
  }
  logout() {
    try {

      let obj = {};
      this.adminservice.accountlogout(obj).subscribe({
        next: res => {
          if (res?.success == 1) {
            this.spinner.hide();
            localStorage.clear();
            this.router.navigate(["/"]);
            setTimeout(() => {
              window.location.reload();
            }, 5000);
            return;
          }


          else {
            this.spinner.hide();
            this.toastr.error("Error");
          }
        },
        error: error => {
          this.spinner.hide();
          this.toastr.error(error.message);
          console.log(error.message);
        }
      }
      );

    }
    catch (error) {

      this.spinner.hide();
      console.log(error);
    }


  }

}
