import { Component, Inject } from '@angular/core';
import { OnInit } from '@angular/core';
//import { MatDialogRef } from '@angular/material/dialog';
import { PackershiftService } from '../../Service/packershift.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerService } from 'ngx-spinner';
import { ActivatedRoute, Router } from "@angular/router";
import { LoginComponent } from '../login/login.component';
import { MAT_DIALOG_DATA, MatDialogRef }
  from
  '@angular/material/dialog'
  ;
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  getPackerShifts: any;
  selectedShift: any;
  PackerShifts: any = ({
    userID: 0,
    shiftID: 0
  })
  roles: string[] = [];


  constructor(private router: Router, private packershiftservice: PackershiftService, private toastr: ToastrService
    , private spinner: NgxSpinnerService, public dialogRef: MatDialogRef<HomeComponent>, @Inject(MAT_DIALOG_DATA)
    public data: any) { }
  ngOnInit(): void {
    this.Getpackershift()
    this.roles = JSON.parse(localStorage.getItem('roles') || '[]');
  }


  Getpackershift() {
    try {
      this.spinner.show();

      let obj = {
        userID: localStorage.getItem('userid'),
        userName: localStorage.getItem('username'),
        channelName: localStorage.getItem('channeltype')

      };


      this.packershiftservice.GetPackerShift(obj).subscribe({
        next: res => {

          if (res?.success == 1) {
            this.getPackerShifts = res.data.packerShifts
            this.selectedShift = res.data.selectedShift
            if (this.selectedShift != null) {
              this.PackerShifts.shiftID = String(this.selectedShift.selectedShift); //this.selectedShift.selectedShift
            }
            this.spinner.hide();
            this.Redirectinvoice();
          }
          else {
            this.spinner.hide();
            this.toastr.warning(res.message);
            return;
          }
        },
        error: error => {
          let obj = {
            //RequestIP: "",
            errorMessage: error.message,
            url: error.url,
            stack: error?.stack,
          };
          //this.adminservice.getfrontloginfo(obj).subscribe((res) => {
          // console.log(res);
          //});
          if (error.status == 400) {
            this.spinner.hide();
            console.log(error.statusText);
          } else {
            this.spinner.hide();
            console.log('Error');

          }
        }
      }
      );
    }
    catch (error) {

      this.spinner.hide();
    }
  }
  onSubmit(): void {
    if (this.selectedShift != null) {
      if (this.PackerShifts.shiftID !== String(this.selectedShift.selectedShift)) {
        const confirmed = confirm('Wrong shift selected. Do you want to continue?');
        if (!confirmed) {
          this.toastr.warning('Please select the correct shift.');
          return;
        }
      }
    }
    this.PackershiftInsert();
  }

  PackershiftInsert() {
    try {

      let obj =
      {
        shiftID: this.PackerShifts.shiftID
      };

      this.spinner.show();
      this.packershiftservice.PackerShift(obj).subscribe({
        next: res => {
          console.log(res);
          console.log(res?.success);
          if (res?.success == 1) {
            this.spinner.hide();
            this.closeDialog();

            this.router.navigate(["/invoice"]);
          }
          else {
            this.spinner.hide();
            this.toastr.warning(res.validationErrors);
            return;
          }
        },
        error: error => {
          let obj = {
            //RequestIP: "",
            errorMessage: error.message,
            url: error.url,
            stack: error?.stack,
          };
          //this.adminservice.getfrontloginfo(obj).subscribe((res) => {
          // console.log(res);
          //});
          if (error.status == 400) {
            this.spinner.hide();
            console.log(error.statusText);
          } else {
            this.spinner.hide();
            console.log('Error');
          }
        }
      }
      );

    } catch (error) {

      this.spinner.hide();
    }

  }
  Redirectinvoice() {
    if (this.selectedShift != null) {

      if (this.selectedShift.totalDispatch > 0) {
        this.closeDialog()
        this.router.navigate(["/invoice"]);
      }
    }
  }
  closeDialog() {
    this.dialogRef.close();
  }
  hasRole(role: string): boolean {
    return this.roles.includes(role);
  }
}

