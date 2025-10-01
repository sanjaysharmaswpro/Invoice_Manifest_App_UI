import { Component ,OnInit, Inject, PLATFORM_ID, ViewChild, ElementRef} from '@angular/core';
import { HeaderComponent } from "../../Layouts/header/header.component";
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MessagesService } from '../../Constants/messages.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerService } from 'ngx-spinner';
import { ProductivityService } from '../../Service/productivity.service';
import { ActivatedRoute, Router, NavigationEnd, RouterModule } from "@angular/router";
import { RouterLink, RouterOutlet } from '@angular/router';
import { AdminService } from '../../Service/admin.service';

@Component({
  selector: 'app-productivity',
  standalone: true,
  imports: [FormsModule, CommonModule, ReactiveFormsModule, MatDialogModule, HeaderComponent],
  templateUrl: './productivity.component.html',
  styleUrl: './productivity.component.css'
})
export class ProductivityComponent implements OnInit {

  getProductivitylist: any ={
    productivity: 0,
    workingHour: 0,
    belowProductivityLimit: 0,
    highProductivityLimit: 0,
    middleProductivityLimitFrom: 0,
    middleProductivityLimitTo: 0,
    averageProductivityImage: "",
    middleProductivityImage: "",
    highProductivityImage: ""
  }
  getProductivityhistory: any
  
    productivity: number = 0;
    workingHour:   number = 0;
    belowProductivityLimit: number = 0;
    highProductivityLimit:number = 0;
    middleProductivityLimitFrom:number = 0;
    middleProductivityLimitTo:number = 0;
    imagePreviews: string[] = [];
    selectedFiles: File[] = [];
  

  constructor(private router: Router, private productivityService: ProductivityService,private adminservice : AdminService, private toastr: ToastrService, private spinner: NgxSpinnerService, private messagesService: MessagesService
    , private dialog: MatDialog//,private enumService: EnumService
  ) { }

  ngOnInit(): void {
    this.GetProductivity();
  }
  GetProductivity() {
      try {
        
        this.spinner.show();
       
  
  
        this.productivityService.GetProductivity().subscribe({
          next: res => {
  
            if (res?.success == 1) {
              this.getProductivitylist= res.data.productivity;
              this.getProductivityhistory= res.data.productivityHistory
            
              this.spinner.hide();
  
            }
            else {
              this.spinner.hide();
              this.toastr.warning(res.message);
             
            }
  
          },
          error: error => {
            let obj = {
              //RequestIP: "",
              errorMessage: error.message,
              url: error.url,
              stack: error?.stack,
            };
            this.adminservice.getfrontloginfo(obj).subscribe({next: res =>  {
             
            }});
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
    InsertUpdateProductivity() {
     try {
 
       this.spinner.show();
       const data = new FormData();
      data.append('productivity', this.getProductivitylist.productivity);
      data.append('workingHour', this.getProductivitylist.workingHour);
      data.append('belowProductivityLimit', this.getProductivitylist.belowProductivityLimit);
      data.append('highProductivityLimit', this.getProductivitylist.highProductivityLimit);
      data.append('middleProductivityLimitFrom', this.getProductivitylist.middleProductivityLimitFrom);
      data.append('middleProductivityLimitTo', this.getProductivitylist.middleProductivityLimitTo);


      if (this.selectedFiles[0]) {
        data.append('averageProductivityImageFile', this.selectedFiles[0]);
      }
      if (this.selectedFiles[1]) {
        data.append('middleProductivityImageFile', this.selectedFiles[1]);
      }
      if (this.selectedFiles[2]) {
        data.append('highProductivityImageFile', this.selectedFiles[2]);
      }
 
 
       this.productivityService.InsertUpdateProductivity(data).subscribe({
         next: res => {
 
           if (res?.success == 1) {
            this.spinner.hide();
         
            
            this.toastr.success(res.message)
            this.imagePreviews = [];
            this.selectedFiles = [];
          
            this.GetProductivity();
           
 
           }
           else {
             this.spinner.hide();
             this.toastr.warning(res.message);
            
           }
 
         },
         error: error => {
           let obj = {
             errorMessage: error.message,
             url: error.url,
             stack: error?.stack,
           };
           this.adminservice.getfrontloginfo(obj).subscribe({next: res =>  {
            
           }});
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
   onFileSelected(event: any, index: number): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      if (!file.type.match('image.*')) {
        this.toastr.warning('Only image files are allowed.');
        return;
      }
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.imagePreviews[index] = e.target.result;
      };
      reader.readAsDataURL(file);
      this.selectedFiles[index] = file;
    }
  }

  removeImage(index: number): void {
    this.imagePreviews[index] = '';
  }
}

