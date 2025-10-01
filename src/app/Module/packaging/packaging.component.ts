import { Component } from '@angular/core';
import { OnInit ,ElementRef,ViewChild } from '@angular/core';
import { PackagingMaterialService } from '../../Service/packaging-material.service';
import { FormsModule ,ReactiveFormsModule} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerService } from 'ngx-spinner';
import { ActivatedRoute, Router } from "@angular/router";
import { MatDialogModule,MatDialog } from '@angular/material/dialog'; 
import { AdminService } from '../../Service/admin.service';
import { HeaderComponent } from "../../Layouts/header/header.component";
import { MessagesService } from '../../Constants/messages.service';

@Component({
  selector: 'app-packaging',
  standalone: true,
  imports: [FormsModule, CommonModule,ReactiveFormsModule,MatDialogModule,HeaderComponent],
  templateUrl: './packaging.component.html',
  styleUrl: './packaging.component.css'
})
export class PackagingComponent implements OnInit {
  getBrandPackaginglist: any;
  getOuterBoxSuggestion: any;
  selectedShift:any;
  searchbrandparm:any;
  BrandPackagingShifts: any =({
    userID : 0,
    shiftID : 0
  })
  brandPackagingobj: any = [
    {
      bpM_BrandName: "",
      bpM_PackageName:"",
      bpM_Length: "",
      bpM_Width: "",
      bpM_Height: "",
      bpM_ProductCategoryid: 0,
      bpM_CreatedBy:"",
      bpM_BarCode: "",
      bpM_ImageURL:"",
      bpM_MandatoryScan: false
    },
  ];
    
    outerBoxSuggestionobj: any = [
      {
        obsM_PackageName:"",
        obsM_Length: "",
        obsM_Width: "",
        obsM_Height: "",
        obsM_CreatedBy:"",
        obsM_BarCode: "",
        obsM_ImageURL:""
      },

  ];
  selectedFiles: FileList | null = null;
  selectedImages: string[] = [];
  getproductcategory: any;
  constructor(private router: Router,private packagingMaterialservice: PackagingMaterialService,private toastr : ToastrService, private spinner : NgxSpinnerService
    ,private dialog : MatDialog,private adminservice : AdminService ,private messagesService : MessagesService ){}
  ngOnInit(): void {
   
    this.GetBrandPackaging()
    this.GetOuterBoxSuggestion()
    
  }

  GetBrandPackaging() {
    try {
      {
        this.spinner.show();
        let searchBox: any;
        searchBox = 'xyz';
        //this.spinner.show();
        this.packagingMaterialservice.GetBrandPackaging(searchBox).subscribe({
          next: res => {

            if (res?.success == 1) {
              this.getBrandPackaginglist = res.data.getBrandPackaginglist
              this.Getproductcategory()
              this.spinner.hide();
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
            this.adminservice.getfrontloginfo(obj).subscribe({next: res =>  {
              console.log(res);
             }});
            if (error.status == 400) {
              console.log(error.statusText);
            } else {
              console.log('Error');
            }
          }
        }
        );
      }
    }
    catch (error) {

      this.spinner.hide();
    }

  }
  onFileSelected(event: any): void {
    /*const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFiles = input.files;
    } else {
      this.selectedFiles = null;
    }*/
      const input = event.target as HTMLInputElement;
      if (input.files && input.files.length > 0) {
        this.selectedFiles = input.files;
        this.selectedImages = [];
        for (let i = 0; i < input.files.length; i++) {
          const reader = new FileReader();
          reader.onload = (e: any) => {
            this.selectedImages.push(e.target.result);
          };
          reader.readAsDataURL(input.files[i]);
        }
      } else {
        this.selectedFiles = null;
        this.selectedImages = [];
      }
    
  }
  removeImage(index: number): void {
    this.selectedImages.splice(index, 1);
  }
  getImageUrl(imagePath: string): string {
    // Adjust the path as needed to ensure it is accessible
    return imagePath.replace(/\\/g, '/'); // Replace backslashes with forward slashes
  }
  InsertBrandPackaging() {
    try {
      {
       
        if (this.brandPackagingobj.bpM_BrandName == '' || this.brandPackagingobj.bpM_BrandName == undefined) {
          this.toastr.warning(this.messagesService.PM_valid_BrandName);
          return;
        }
        if (this.brandPackagingobj.bpM_PackageName == '' || this.brandPackagingobj.bpM_PackageName == undefined) {
          this.toastr.warning(this.messagesService.PM_valid_Packaging_Name);
          return;

        }
        if (this.brandPackagingobj.bpM_Length == '' || this.brandPackagingobj.bpM_Length == undefined) {
          this.toastr.warning(this.messagesService.PM_valid_Length);
          return;
        }
        if (this.brandPackagingobj.bpM_Width == '' || this.brandPackagingobj.bpM_Width == undefined) {
          this.toastr.warning(this.messagesService.PM_valid_Width);
          return;
        }
        if (this.brandPackagingobj.bpM_Height == '' || this.brandPackagingobj.bpM_Height == undefined) {
          this.toastr.warning(this.messagesService.PM_valid_Height);
          return;
        }
        if (this.brandPackagingobj.bpM_BarCode == '' || this.brandPackagingobj.bpM_BarCode == undefined) {
          this.toastr.warning(this.messagesService.PM_valid_Barcode);
          return;
        }
        if (!this.messagesService.vardecimalproductivity.test(this.brandPackagingobj.bpM_Length.toString()) && (this.brandPackagingobj.bpM_Length.toString()) >'0') {
          this.toastr.warning(this.messagesService.PM_valid_decimalLength);
          return;
        }
        if (!this.messagesService.vardecimalproductivity.test(this.brandPackagingobj.bpM_Width.toString())) {
          this.toastr.warning(this.messagesService.PM_valid_decimalWidth);
          return;
        }
        if (!this.messagesService.vardecimalproductivity.test(this.brandPackagingobj.bpM_Height.toString())) {
          this.toastr.warning(this.messagesService.PM_valid_decimalHeight);
          return;
        }
    
        if (this.brandPackagingobj.bpM_ProductCategoryid == "" || this.brandPackagingobj.bpM_ProductCategoryid == 0 || this.brandPackagingobj.bpM_ProductCategoryid == null) {
          this.toastr.warning(this.messagesService.PM_valid_ProductCategory);
          return;
        }

        if (this.selectedFiles == null || this.selectedFiles.length === 0) {
          this.toastr.warning('Please upload an image.');
          return;
        }


        this.spinner.show();
          const formData = new FormData();
          formData.append('bpM_BrandName', this.brandPackagingobj.bpM_BrandName);
          formData.append('bpM_PackageName', this.brandPackagingobj.bpM_PackageName);
          formData.append('bpM_Length', this.brandPackagingobj.bpM_Length.toString());
          formData.append('bpM_Width', this.brandPackagingobj.bpM_Width.toString());
          formData.append('bpM_Height', this.brandPackagingobj.bpM_Height.toString());
          formData.append('bpM_ProductCategoryid',this.brandPackagingobj.bpM_ProductCategoryid); // this.brandPackagingobj.bpM_ProductCategoryid
          formData.append('bpM_BarCode', this.brandPackagingobj.bpM_BarCode);
          formData.append('bpM_CreatedBy', localStorage.getItem('userid') || '');
          formData.append('bpM_MandatoryScan', this.brandPackagingobj.bpM_MandatoryScan);
          if (this.selectedFiles) {
            for (let i = 0; i < this.selectedFiles.length; i++) {
              formData.append('file', this.selectedFiles[i]); 
            }
          } else {
            formData.append('file', '');
          }
        this.spinner.show();
        this.packagingMaterialservice.InsertBrandPackaging(formData).subscribe({
          next: res => {

            if (res?.success == 1) {

              this.toastr.success(res.message)
              this.spinner.hide();
              window.location.reload();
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
              console.log(res);
             }});
            if (error.status == 400) {
              console.log(error.statusText);
              this.spinner.hide();
            } else {
              console.log('Error');
              this.spinner.hide();
            }
          }
        }
        );
      }
    }
    catch (error) {

      this.spinner.hide();
    }

  }
  // DeleteBrandPackaging( brandpackdeltid:any)
  confirmBrandPackagingDelete(bpM_ID: any): void {
    const confirmed = confirm('Are you sure you want to delete this item?');
    if (confirmed) {
      this.DeleteBrandPackaging(bpM_ID);
    }
  }
  DeleteBrandPackaging(brandpackdeltid: any) {
    this.spinner.show();
    this.packagingMaterialservice.DeleteBrandPackaging(brandpackdeltid).subscribe({
      next: (resp) => {
        if (resp?.success == -1) {
          this.toastr.warning(resp.message)
          this.spinner.hide();
        }
        else if (resp?.success == 1) {
          this.toastr.success(resp.message)
          this.spinner.hide();
          this.GetBrandPackaging()
          //this.regtable = false;
          //this.updtable = true;
        }
        else {
          this.toastr.warning(resp.message)
          this.spinner.hide();
        }
      },
      error: (error) => {
        // handle error here
        console.error(error);
        this.spinner.hide();
      },
      complete: () => {
        // handle completion here (optional)
        console.log('Request completed');
      }
    });
  }
  //update

  onupdateStatusChangeBrandPackaging(bpM_ID: any, event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    const bpM_ActiveStatus = inputElement.checked ? 1 : 0;
    this.updateBrandPackaging(bpM_ID, bpM_ActiveStatus);
  }

  updateBrandPackaging(bpM_ID: any, bpM_ActiveStatus: number): void {
    this.spinner.show();
    const data: any = {
      id: bpM_ID,
      isActive: bpM_ActiveStatus
    }

    this.packagingMaterialservice.updateBrandPackaging(data).subscribe({
      next: (res) => {
        this.spinner.hide();
        if (res.success) {
          this.toastr.success('Brand Packaging status updated successfully');
          //this.loadPackagingList();
        } else {
          this.toastr.error(res.message);
        }
      },
      error: (error) => {
        this.spinner.hide();
        this.toastr.error('Error updating Brand Packaging status');
        console.error(error);
      }
    });
  }



  GetOuterBoxSuggestion() {
    try {
      {
        this.spinner.show();
        let searchBox: any;
        searchBox = 'xyz';
        //this.spinner.show();
        this.packagingMaterialservice.GetOuterBoxSuggestion(searchBox).subscribe({
          next: res => {

            if (res?.success == 1) {
              this.getOuterBoxSuggestion = res.data.getOuterBoxSuggestionlist
              this.spinner.hide();

              //this.Redirectinvoice()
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
            this.adminservice.getfrontloginfo(obj).subscribe({next: res =>  {
              console.log(res);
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
    }
    catch (error) {

      this.spinner.hide();
    }

  }

  InsertOuterBoxSuggestion() {
    try {
      {
        if (this.outerBoxSuggestionobj.obsM_PackageName == '' || this.outerBoxSuggestionobj.obsM_PackageName == undefined) {
          this.toastr.warning(this.messagesService.PM_valid_OuterboxName);
          return;
        }
        if (this.outerBoxSuggestionobj.obsM_Length == '' || this.outerBoxSuggestionobj.obsM_Length == undefined) {
          this.toastr.warning(this.messagesService.PM_valid_Length);
          return;
        }
        if (this.outerBoxSuggestionobj.obsM_Width == '' || this.outerBoxSuggestionobj.obsM_Width == undefined) {
          this.toastr.warning(this.messagesService.PM_valid_Width);
          return;
        }
        if (this.outerBoxSuggestionobj.obsM_Height == '' || this.outerBoxSuggestionobj.obsM_Height == undefined) {
          this.toastr.warning(this.messagesService.PM_valid_Height);
          return;
        }
       
        if (!this.messagesService.vardecimalproductivity.test(this.outerBoxSuggestionobj.obsM_Length.toString())) {
          this.toastr.warning(this.messagesService.PM_valid_decimalLength);
          return;
        }
        if (!this.messagesService.vardecimalproductivity.test(this.outerBoxSuggestionobj.obsM_Width.toString())) {
          this.toastr.warning(this.messagesService.PM_valid_decimalWidth);
          return;
        }
        if (!this.messagesService.vardecimalproductivity.test(this.outerBoxSuggestionobj.obsM_Height.toString())) {
          this.toastr.warning(this.messagesService.PM_valid_decimalHeight);
          return;
        }
        if (this.selectedFiles == null || this.selectedFiles.length === 0) {
          this.toastr.warning('Please upload an image.');
          return;
        }
              
          

          this.spinner.show();

       
          const formData = new FormData();
          formData.append('obsM_PackageName', this.outerBoxSuggestionobj.obsM_PackageName);
          formData.append('obsM_Length', this.outerBoxSuggestionobj.obsM_Length.toString());
          formData.append('obsM_Width', this.outerBoxSuggestionobj.obsM_Width.toString());
          formData.append('obsM_Height', this.outerBoxSuggestionobj.obsM_Height.toString());
          formData.append('obsM_BarCode', this.outerBoxSuggestionobj.obsM_BarCode);
          formData.append('obsM_CreatedBy', localStorage.getItem('userid') || '');
      
          if (this.selectedFiles && this.selectedFiles.length > 0) {
            formData.append('file', this.selectedFiles[0]); // Append the first file
          } else {
            formData.append('file', ''); // Send empty value if no file is chosen
          }
        this.spinner.show();
        this.packagingMaterialservice.InsertOuterBoxSuggestion(formData).subscribe({
          next: res => {

            if (res?.success == 1) {

               this.toastr.success(res.message)
              this.spinner.hide();
              window.location.reload();
            }
            else {
              this.toastr.warning(res.message);
              console.log("Error")
              this.spinner.hide();
            }

          },
          error: error => {
            let obj = {
              errorMessage: error.message,
              url: error.url,
              stack: error?.stack,
            };
            this.adminservice.getfrontloginfo(obj).subscribe({next: res =>  {
              console.log(res);
             }});
            if (error.status == 400) {
              console.log(error.statusText);
            } else {
              console.log('Error');
            }
          }
        }
        );
      }
    }
    catch (error) {

      this.spinner.hide();
      console.log(error);
    }

  }

  // DeleteBrandPackaging( brandpackdeltid:any)
  confirmOuterBoxSuggestion(obsM_ID: any): void {
    const confirmed = confirm('Are you sure you want to delete this item?');
    if (confirmed) {
      this.DeleteOuterBoxSuggestion(obsM_ID);
    }
  }
  DeleteOuterBoxSuggestion(Outerbrandpackdeltid: any) {
    this.spinner.show();
    this.packagingMaterialservice.DeleteOuterBoxSuggestion(Outerbrandpackdeltid).subscribe({
      next: (resp) => {
        if (resp?.success == -1) {
          this.toastr.warning(resp.message)
          this.spinner.hide();
        }
        else if (resp?.success == 1) {
          this.toastr.success(resp.message)
          this.spinner.hide();
          this.GetOuterBoxSuggestion()
          
        }
        else {
          this.toastr.warning(resp.message)
          this.spinner.hide();
        }
      },
      error: (error) => {
        // handle error here
        console.error(error);
        this.spinner.hide();
      },
      complete: () => {
        // handle completion here (optional)
        console.log('Request completed');
      }
    });
  }


  //update

  onupdateStatusChangeOuterBoxSuggestion(obsM_ID: any, event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    const obsM_ActiveStatus = inputElement.checked ? 1 : 0;
    this.updateOuterBoxSuggestion(obsM_ID, obsM_ActiveStatus);
  }
  updateOuterBoxSuggestion(obsM_ID: any, obsM_ActiveStatus: Number): void {
    this.spinner.show();
    const data: any = {
      id: obsM_ID,
      isActive: obsM_ActiveStatus
    };
    this.packagingMaterialservice.updateOuterBoxSuggestion(data).subscribe({
      next: (resp) => {
        if (resp?.success == -1) {
          this.toastr.warning(resp.message)
          this.spinner.hide();
        }
        else if (resp?.success == 1) {
          this.toastr.success(resp.message)
          this.spinner.hide();
          this.GetOuterBoxSuggestion()
         
        }

        else {
          this.toastr.warning(resp.message)
          this.spinner.hide();
        }
      },
      error: (error) => {
        // handle error here
        console.error(error);
        this.spinner.hide();
      },
      complete: () => {
        // handle completion here (optional)
        console.log('Request completed');
      }
    });
  }

  Getproductcategory(){
  try {
    {
      this.spinner.show();
     
     
      this.packagingMaterialservice.Getproductcategory().subscribe({
        next: res => {

          if (res?.success == 1) {
            this.getproductcategory = res.data
            this.spinner.hide();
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
          this.adminservice.getfrontloginfo(obj).subscribe({next: res =>  {
            console.log(res);
           }});
          if (error.status == 400) {
            console.log(error.statusText);
          } else {
            console.log('Error');
          }
        }
      }
      );
    }
  }
  catch (error) {

    this.spinner.hide();
  }
}
         


      preventSpecialCharsNumbers(event: any) {
        var k;
        k = event.charCode;
        return (
          ((k > 64 && k < 91) ||
            (k > 96 && k < 123) ||
            k == 8 ||
            k == 32 ||
            (k >= 48 && k <= 57)) &&
          k > 31 &&
          (k < 48 || k > 57)
        );
      }
    
      // validations Alphabet for input fields
      preventSpecialCharsAlphabet(event: any) {
        var k;
        k = event.charCode;
        return (
          (k > 47 && k <58)
        );
      }
      // Preventing special chars 
      preventSpecialChars(event: any) {
        var k;
        k = event.charCode;
        return (
          ((k > 64 && k < 91) || // upper alpha (A-Z)
            (k > 96 && k < 123) || // lower alpha (a-z)
            k == 8 ||
            k == 32 ||
            (k >= 48 && k <= 57)) // numeric (0-9)
        
        );
      }
      openModal() {
        this.brandPackagingobj.bpM_MandatoryScan = false
        const modal = document.getElementById('BrandPackagingModal')!;
        modal.classList.add('show');
        modal.style.display = 'block';
        
      }
      
      closeModal() {
        const modal = document.getElementById('BrandPackagingModal')!;
        modal.classList.remove('show');
        modal.style.display = 'none';
        //this.Reload()
        window.location.reload();
      }
      closeModal1() {
        const modal = document.getElementById('addpackingmaterialModal')!;
        modal.classList.remove('show');
        modal.style.display = 'none';
        //this.Reload()
        window.location.reload();
      }
      
      Reload()
      {
        this.getBrandPackaginglist='';
        this.getOuterBoxSuggestion='';
        this.GetBrandPackaging()
        this.GetOuterBoxSuggestion()
      }

     /* searchAllfields() {
    
        let ar = JSON.parse(JSON.stringify(this.employeelistbackup));
        //console.log('search',ar);
        if (this.searchtxt.length != 0) {
          const filter = ar.filter((e: any) => {
            return (
              e.employeeName
                .toLowerCase()
                .includes(this.searchtxt.toLowerCase()) ||
              e.employeeCode.includes(this.searchtxt)
              // e.firstName
              //   .toLowerCase()
              //   .includes(this.searchtxt.toLowerCase()) ||
              // e.email
              //   .toString()
              //   .toLowerCase()
              //   .includes(this.searchtxt.toLowerCase()) 
            );
          });
          ar = filter;
          // console.log(ar,'hgyuhgy');
        }
        if (this.selectedcategory.length !== 0) {
          const filter = ar.filter((e: any) => {
            return this.selectedcategory.toString().includes(e.empCatSno);
          });
          ar = filter;
        }
        if (this.selectedtype.length != 0) {
          const filter = ar.filter((e: any) => {
              return this.selectedtype.includes(e.isInternal);
          });
          ar = filter;
        }
        if (this.selectedstatus.length != 0) {
          const filter = ar.filter((e: any) => {
              return this.selectedstatus.toString().includes(e.isActive);
          });
          ar = filter;
        }
    
        this.employeelist = [];
    
        ar.forEach((ele: any) => {
          //console.log(ele);
          this.employeelist.push({
            employeeCode: ele.employeeCode,
            firstName: ele.firstName,
            employeeName:ele.employeeName,
            isInternal: ele.isInternal,
            empCatName: ele.empCatName,
            email: ele.email,
            gender: ele.gender,
            isActive:ele.isActive,
            address:ele.address,
            approvedBy:ele.approvedBy,
            citySNo:ele.citySNo,
            countrySNo:ele.countrySNo,
            createdBy:ele.createdBy,
            createdOn:ele.createdOn,
            dateOfBirth:ele.dateOfBirth,
            deletedBy:ele.deletedBy,
            deletedOn:ele.deletedOn,
            empCatSno:ele.empCatSno,
            employeeSNo:ele.employeeSNo,
            fatherName:ele.fatherName,
            firm:ele.firm,
            isActiveStatus:ele.isActiveStatus,
            isDeleted:ele.isDeleted,
            isPatsanWorker:ele.isPatsanWorker,
            documentTypeSno:ele.documentTypeSno,
            isAssorter:ele.isAssorter,
            joiningDate:ele.joiningDate,
            lastName:ele.lastName,
            mobileNo:ele.mobileNo,
            panNo:ele.panNo,
            phoneNo:ele.phoneNo,
            qualification:ele.qualification,
            remarks:ele.remarks,
            rowTimeStamp:ele.rowTimeStamp,
            salary:ele.salary,
            stateSNo:ele.stateSNo,
            sysAidId:ele.sysAidId,
            updatedBy:ele.updatedBy,
            updatedOn:ele.updatedOn,
            zipCode:ele.zipCode
          });
         // console.log('filter',this.employeelist)
        });
        
       
    
      }*/

}
