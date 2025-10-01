import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators, FormBuilder, } from "@angular/forms";
import { AdminService } from '../../Service/admin.service';
import { ActivatedRoute, Router } from "@angular/router";
//import { routes } from '../../app.routes';
import { Subject } from "rxjs";
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HomeComponent } from '../home/home.component';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { MessagesService } from '../../Constants/messages.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, ReactiveFormsModule, MatDialogModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {
  LiveCallerCountlists: any = "";

  ispassword: any = true
  forminp: any = ({
    username: '',
    password: '',
    usernametemp: '',
    channeltype: 4,
    hostname:''
  })

  constructor(private router: Router, private adminservice: AdminService, private toastr: ToastrService, private spinner: NgxSpinnerService, private dialog: MatDialog
    , private msg: MessagesService
  ) { }
  ngOnInit(): void {
    this.systemname();


  }

  show() {
    this.ispassword = !this.ispassword;
  }

  openDialog(): void {
    let dialogRef = this.dialog.open(HomeComponent, {
      width: '600px',
          backdropClass: 'black-backdrop'
      //data: {name:'John Doe'},panelClass:'my-custom-dialog',
      //html:'<p>This is a custom dialog.</p>         <p>You can add any HTML content here.</p>       `

    });

    dialogRef.afterClosed().subscribe((result: any) => {
      //console.log(`Dialog result: ${result}`);

    });
  }
  login(logindata: any) {
    try {


      //Validation
      if (logindata.username == "") {
        this.toastr.warning(this.msg.username);
        return;
      }

      if (logindata.channeltype == "4") {
        this.toastr.warning(this.msg.selectchannel);
        return;
      }
      else if (logindata.username == "") {
        this.toastr.warning(this.msg.username);
        return;

      }
      else if (logindata.password == "") {
        this.toastr.warning(this.msg.password);
        return;
      }
      else if (logindata.username.toLowerCase().includes('temp') && logindata.usernametemp === "") {

        this.toastr.warning(this.msg.tempusername);
        return;



      }
      else if (logindata.hostname == "") {
        this.toastr.warning(this.msg.hostname);
        return;
      }



      let channeltypename: any;
      let hostname: string = logindata.hostname;

      if (logindata.channeltype === '0') {
        channeltypename = 'TJC';
      } else {
        channeltypename = 'TJCIW';
      }

      let obj = {
        UserName: logindata.username,
        Password: logindata.password,
        ChannelType: channeltypename,
        hostName: logindata.hostname,
        packerName: logindata.usernametemp
      };



      this.spinner.show();
     
      this.adminservice.userLogin(obj).subscribe({
        next: res => {
          if (res?.success < 1) {
            this.spinner.hide();
            this.toastr.warning(res.message);
            localStorage.clear();
            return;
          }
          else if (res?.success > 1) {
            this.spinner.hide();
            this.toastr.warning(res.message);
            localStorage.clear();
            return;
          }
          else {

            this.spinner.hide();
            localStorage.setItem("authToken", res.data.accessToken);
            localStorage.setItem("userid", res.data.userId);
            localStorage.setItem("username", res.data.userName);
            localStorage.setItem("channeltype", channeltypename);
            localStorage.setItem("roles", JSON.stringify(res.data.roles));
            localStorage.setItem("packername", res.data.packerName);
            localStorage.setItem("hostname", hostname);
            this.toastr.success(this.msg.loginsuccess);
            this.openDialog();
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
  systemname() {
    try {



      this.spinner.show();
      this.adminservice.Getsystemname().subscribe({
        next: res => {
         if (res?.success != 1) {
            this.spinner.hide();
            this.toastr.warning(res.message);
            return;
          }
          else 
          {

          //console.log(res.data);
          this.forminp.hostname = res.data;
            this.spinner.hide();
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
