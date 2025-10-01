import { Component, HostListener, QueryList, ViewChildren, ChangeDetectorRef } from '@angular/core';
import { OnInit, Inject, PLATFORM_ID, ViewChild, ElementRef } from '@angular/core';
//import { MatDialogRef } from '@angular/material/dialog';
import { DispatchService } from '../../Service/dispatch.service';
import { AdminService } from '../../Service/admin.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerService } from 'ngx-spinner';
import { ActivatedRoute, Router, NavigationEnd, RouterModule } from "@angular/router";
import { RouterLink, RouterOutlet } from '@angular/router';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MessagesService } from '../../Constants/messages.service';
import { HeaderComponent } from "../../Layouts/header/header.component";
import { ShippingJourneyStep, ShippingJourneyExecutor, ShippingInvoiceType, DispatchlabelEnum } from '../../Constants/enum.service';
import { ChartOptions, ChartType } from 'chart.js';
import { ChartDataset } from 'chart.js/auto';
import { NgChartsModule } from 'ng2-charts';


interface DispatchData {
  hourLabel: number;
  dispatchCount: number;
}

interface ChartData {
  invoiceType: string;
  totalDispatch: number;
  hourlyDispatch: number;
  hourLabels: { hourLabel: number }[];
  avgDispatches: DispatchData[];
  maxDispatches: DispatchData[];
  userDispatches: DispatchData[];
}
/*
const rawData: ChartData =  {
  invoiceType: "Single",
  totalDispatch: 1,
  hourlyDispatch: 1,
  hourLabels: [
    { hourLabel: 0 }, { hourLabel: 1 }, { hourLabel: 2 }, { hourLabel: 3 }, { hourLabel: 4 },
    { hourLabel: 5 }, { hourLabel: 6 }, { hourLabel: 7 }, { hourLabel: 8 }, { hourLabel: 9 },
    { hourLabel: 10 }, { hourLabel: 11 }, { hourLabel: 12 }, { hourLabel: 13 }, { hourLabel: 14 },
    { hourLabel: 15 }, { hourLabel: 16 }
  ],
  avgDispatches: Array(17).fill({ dispatchCount: 8 }).map((d, i) => ({ hourLabel: i, dispatchCount: d.dispatchCount })),
  maxDispatches: [
    { hourLabel: 0, dispatchCount: 0 }, { hourLabel: 1, dispatchCount: 0 }, { hourLabel: 2, dispatchCount: 0 },
    { hourLabel: 3, dispatchCount: 0 }, { hourLabel: 4, dispatchCount: 0 }, { hourLabel: 5, dispatchCount: 0 },
    { hourLabel: 6, dispatchCount: 1 }, { hourLabel: 7, dispatchCount: 3 }, { hourLabel: 8, dispatchCount: 2 },
    { hourLabel: 9, dispatchCount: 18 }, { hourLabel: 10, dispatchCount: 0 }, { hourLabel: 11, dispatchCount: 0 },
    { hourLabel: 12, dispatchCount: 0 }, { hourLabel: 13, dispatchCount: 0 }, { hourLabel: 14, dispatchCount: 0 },
    { hourLabel: 15, dispatchCount: 0 }, { hourLabel: 16, dispatchCount: 0 }
  ],
  userDispatches: [
    { hourLabel: 0, dispatchCount: 0 }, { hourLabel: 1, dispatchCount: 0 }, { hourLabel: 2, dispatchCount: 0 },
    { hourLabel: 3, dispatchCount: 0 }, { hourLabel: 4, dispatchCount: 0 }, { hourLabel: 5, dispatchCount: 0 },
    { hourLabel: 6, dispatchCount: 1 }, { hourLabel: 7, dispatchCount: 3 }, { hourLabel: 8, dispatchCount: 2 },
    { hourLabel: 9, dispatchCount: 2 }, { hourLabel: 10, dispatchCount: 0 }, { hourLabel: 11, dispatchCount: 0 },
    { hourLabel: 12, dispatchCount: 0 }, { hourLabel: 13, dispatchCount: 0 }, { hourLabel: 14, dispatchCount: 0 },
    { hourLabel: 15, dispatchCount: 0 }, { hourLabel: 16, dispatchCount: 0 }
  ]
};*/
@Component({
  selector: 'app-invoice',
  standalone: true,
  imports: [FormsModule, CommonModule, ReactiveFormsModule, MatDialogModule, HeaderComponent, NgChartsModule
  ],
  templateUrl: './invoice.component.html',
  styleUrl: './invoice.component.css'
})
export class InvoiceComponent implements OnInit {

  //@ViewChild('refreshModal') refreshModal!: ElementRef;
  private refreshConfirmed: boolean = false;
  @ViewChildren('invoiceInput') invoiceInputs!: QueryList<ElementRef>;
  @ViewChild('scanItemCodeL1Input') scanItemCodeL1Input!: ElementRef;
  public lineChartOptions: ChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        labels: { usePointStyle: true }
      }

    },
    scales: {
      x: {
        ticks: { color: 'gray' },
        title: {
          display: true,
          text: 'Hours',
          color: 'gray'
        }
      },
      y: {
        ticks: { color: 'gray' },
        title: {
          display: true,
          text: 'Item Count',
          color: 'gray'
        }
      }
    }
  };
  /*
  public lineChartType: ChartType = 'line';
  
  public lineChartData: ChartDataset[] = [
    { data: [10, 50, 70, 60, 90, 50, 40, 100, 200], label: 'Current User : ', borderColor: 'blue', backgroundColor: 'rgba(0, 0, 255, 0.1)' },
    { data: [50, 50, 50, 70, 100, 110, 100, 90, 80], label: 'Avg productivity ', borderColor: 'red', backgroundColor: 'rgba(255, 0, 0, 0.1)' },
    { data: [20, 60, 100, 120, 90, 80, 110, 130, 160], label: 'Highest curent Productivity ', borderColor: 'green', backgroundColor: 'rgba(0, 255, 0, 0.1)' }
  ];

  public lineChartLabels: string[] = ['0', '2', '4', '6', '8', '10', '12', '14', '16'];
  */
  public lineChartType: ChartType = 'line';

  public lineChartData: ChartDataset[] = [];
  /*{
    data: rawData.userDispatches.map(d => d.dispatchCount),
    label: 'User Dispatches',
    borderColor: 'blue',
    backgroundColor: 'rgba(0, 0, 255, 0.1)',
  },
  {
    data: rawData.avgDispatches.map(d => d.dispatchCount),
    label: 'Avg Dispatches',
    borderColor: 'red',
    backgroundColor: 'rgba(255, 0, 0, 0.1)',
  },
  {
    data: rawData.maxDispatches.map(d => d.dispatchCount),
    label: 'Max Dispatches',
    borderColor: 'green',
    backgroundColor: 'rgba(0, 255, 0, 0.1)',
  }
];*/

  public lineChartLabels: string[] = []//rawData.hourLabels.map(h => h.hourLabel.toString());
  getinvoicecode: string = '';
  getInvoiceItemdetail: any;
  getInvoicedetail: any = {
    invoiceDetail: {
      systemWeight: 0, // Initialize with a default value
    }
  };
  getmarkInvoiceItemToSQ: any = [] = []
  scanItemCodeIIS: any;
  automaticcloseInvoiceItem: number = 0;

  totalWeight: number = 0;
  prevoiustotalWeight: number = 0;
  totalWeightInput: number = 0;
  systemWeight: number = 0;
  totalgross: number = 0;
  outerBoxImageUrl: string = '';
  getitemCode: string = '';
  getcontainerCode: string = '';
  getInvoiceItem: any = '';
  getInvoiceItemscan: any = '';
  getInvoicecontainerItem: any[] = [];
  totalInvoices: number = 0;
  remainingInvoices: number = 0;
  errorInvoice: number = 0;
  activeIndex = 0;
  scanItemCode: any;
  scanItemCodeL1: any = '';
  scanitemcountL1: number = 0;
  scanItemCodeL1checker: any = '';
  scanItemCodeL11checker: any = '';
  hideRescanitemorenterquantity: any = 0;
  countchecker: number = 0
  errormsg: any = '';
  fileValue: any;
  printerName: any;
  fileName: any;
  isSavePrintFile: any;
  delimiter: any;
  print_return_sticker: any;
  ischeckprinting: number = 0;
  invoiceCode: string = "";
  Checkreturnlabelprintstatus: number = 0;
  gettotalinvoice: { invoiceCode: string, status: number }[] = []
  automaticclose: number = 0;
  perferancediliveryservice: any;
  invoicetype: number = 0;
  getUserProductivity: any;
  gethourlyproductivity: any;
  gostatus: number = 0;
  roles: string[] = [];
  labelCount: number = 2;
  isreprint: number = 0;
  hideSQquantity: number = 0;
  HermesSTDService: boolean = true;
  HermesLLService: boolean = true;
  isProcessingInvoice: boolean = false;
  ismarkInvoiceItemToSQ: boolean = false;
  isRescanitemorenterquantityGo: boolean = false;
  isInvoiceItemListGo: boolean = false;
  totalStatusCount: number = 0;
  status1Count: number = 0;
  maxordercount: number = 0;
  graphImageURL: string = '';


  constructor(private router: Router, private dispatchService: DispatchService, private adminservice: AdminService, private toastr: ToastrService, private spinner: NgxSpinnerService, private messagesService: MessagesService
    , private dialog: MatDialog, private cdr: ChangeDetectorRef//,private enumService: EnumService
  ) {

  }
  ngOnInit(): void {
    this.ischeckprinting = 0;
    document.getElementById('containerCode')?.focus();
    this.GetUserProductivity();
    this.roles = JSON.parse(localStorage.getItem('roles') || '[]');

  }


  @HostListener('window:keydown', ['$event'])
  handleKeyDown(event: KeyboardEvent) {

    switch (event.key) {
      case 'F1':
        event.preventDefault();
        if (this.ischeckprinting != 0) {
          if (this.getInvoicedetail.isLLServiceDisabled === false) {
            this.GetRoyalMailDispatchLabel('LL1', event);
          }
        }
        break;
      case 'F2':
        event.preventDefault();
        if (this.ischeckprinting != 0) {
          if (this.getInvoicedetail.isRMServiceDisabled === false) {
            this.GetRoyalMailDispatchLabel('RM', event);
          }
        }
        break;
      case 'F3':
        event.preventDefault();
        if (this.ischeckprinting != 0) {
          if (this.getInvoicedetail.isP2PServiceDiabled === false) {
            this.GetRoyalMailDispatchLabel('P2P', event);
          }
        }
        break;
      case 'F4':
        event.preventDefault();
        if (this.ischeckprinting != 0) {
          if (this.getInvoicedetail.isHermesSTDServiceDisabled === false) {
            this.GetHermesDispatchLabel('Standard', event);
          }
        }
        break;
      case 'F5':
        event.preventDefault();
        if (this.ischeckprinting != 0) {
          if (this.getInvoicedetail.isHermesLLServiceDisabled === false) {
            this.GetHermesDispatchLabel('LL', event);
          }
        }
        break;
    }

  }




  /*@HostListener('window:beforeunload', ['$event'])
  unloadNotification($event: any): void {
    if (!this.refreshConfirmed) {
      $event.preventDefault(); // Prevent the default behavior
      $event.returnValue = ''; 
      this.showModal();
    }
  }

  showModal(): void {
    *//*const modalElement = this.refreshModal.nativeElement;
const modal = new bootstrap.Modal(modalElement);
modal.show();*/
  /*const modalElement = this.refreshModal.nativeElement;
  const modal = new bootstrap.Modal(modalElement);
  modal.show();*//*
  const modal = document.getElementById('refreshModal')!;
        modal.classList.add('show');
        modal.style.display = 'block';
}

confirmRefresh(): void {
 this.refreshConfirmed = true;
  window.location.reload();
}*/

  @HostListener('window:beforeunload', ['$event'])
  unloadNotification($event: any): void {
    if (!this.refreshConfirmed) {
      $event.preventDefault(); // Prevent the default behavior
      $event.returnValue = '';
      //this.insertcontainerlog(this.getcontainerCode ,"",ShippingJourneyStep.ScanContainer,ShippingJourneyStep.ScanContainer,"ScanContainer",this.invoicetype)

      // this.showModal();
    }
  }

  showModal(): void {
    const modal = document.getElementById('refreshModal')!;
    modal.classList.add('show');
    modal.style.display = 'block';
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('role', 'dialog');

    // Add backdrop
    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop fade show';
    document.body.appendChild(backdrop);

    // Disable scrolling on the body
    document.body.classList.add('modal-open');
    document.body.style.overflow = 'hidden';
  }

  confirmRefresh(): void {
    this.refreshConfirmed = true;
    window.location.reload();
  }

  hasRole(role: string): boolean {
    return this.roles.includes(role);
  }
  GetContainerInvoices() {
    try {
      if (this.getcontainerCode == null || this.getcontainerCode == "") {
        this.toastr.warning(this.messagesService.IM_containerCode);
        return;
      }

      this.spinner.show();

      const data: any = {
        itemCode: '',//this.getitemCode ?? '',
        containerCode: this.getcontainerCode,
        machineName: localStorage.getItem('hostname'),
      }


      this.dispatchService.GetContainerInvoices(data).subscribe({
        next: res => {

          if (res?.success == 1) {
            this.getInvoiceItem = res.data.containerInvoices;

            this.getInvoiceItemscan = this.getInvoiceItem;
            this.getInvoicecontainerItem = res.data.containerInvoiceItems

            console.log('this.getInvoiceItem', this.getInvoiceItem);
            console.log('this.getInvoicecontainerItem', this.getInvoicecontainerItem);


            this.getInvoiceItem.forEach((item: any) => {
              const match = this.getInvoicecontainerItem.find(
                (c: any) =>
                  (c.invoiceCode?.trim() ?? "") === (item.invoiceCode?.trim() ?? "") &&
                  c.isSingleSkuInvoice === true
              );

              if (match) {
                console.log("match object", match);
                console.log('match.itemCode', match.itemCode);
                console.log('match.brandName', match.brandName);
                item.brandName = match.brandName;
                item.stockCode = match.itemCode;

              }
            });


            // console.log('this.getInvoiceItem', this.getInvoiceItem);
            //           console.log('this.getInvoicecontainerItem', this.getInvoicecontainerItem);





            // console.log('updated this.getInvoiceItem', this.getInvoiceItem);
            // console.log('updated  this.getInvoicecontainerItem', this.getInvoicecontainerItem);




            //  console.log(this.getInvoiceItemscan);
            //  console.log(this.getInvoicecontainerItem);
            // console.log(res.data.containerInvoiceItems);
            //  console.log('get data from databse end');


            this.totalInvoices = res.data.containerInvoiceInfo.totalInvoices;
            this.remainingInvoices = res.data.containerInvoiceInfo.remainingInvoices;
            this.errorInvoice = res.data.containerInvoiceInfo.errorInvoice;


            if (this.getInvoiceItemscan.length != 1) {
              this.Getitemcode()
            }
            else {
              this.setFocus();
              this.GetInvoiceDetail()
            }

            this.updateTotalInvoice();

            //this.setFocus();
            //this.insertcontainerlog(this.getcontainerCode ,"",ShippingJourneyStep.ScanContainer,ShippingJourneyStep.ScanContainer,"ScanContainer",this.invoicetype)
            this.gostatus = 1
            this.spinner.hide();

          }
          else {
            this.spinner.hide();
            this.toastr.warning(res.message);

          }

        },
        error: error => {

          if (error = 'undefined') {


            console.log('GetContainerInvoices 1 -> undefined Unknown error');
            this.router.navigate(["/"]);
          }
          let obj = {
            errorMessage: error?.message || 'Unknown error',
            url: error?.url || 'Unknown URL GetContainerInvoices',
            stack: error?.stack || 'No stack trace available',
          };
          this.adminservice.getfrontloginfo(obj).subscribe({
            next: res => {

            }
          });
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

  GetInvoiceDetail() {

    try {
      this.spinner.show();
      this.Resetbeforeinvoicescan()

      let Pinviocecode: any;
      if (this.invoiceCode == null || this.invoiceCode == "" || this.invoiceCode == undefined) {

        if (this.getInvoiceItemscan && this.getInvoiceItemscan.length > 0 && this.activeIndex < this.getInvoiceItemscan.length) {
          Pinviocecode = this.getInvoiceItemscan[this.activeIndex].invoiceCode;
        } else {
          this.toastr.warning(this.messagesService.IM_Containerandinvoicecode, 'Error');
          this.spinner.hide();
          return;
        }
      }
      else {
        Pinviocecode = this.invoiceCode
      }


      const invoiceCode = Pinviocecode;
      this.getinvoicecode = invoiceCode


      // console.log('GetInvoiceDetail()--invoiceCode', invoiceCode);

      if (this.getinvoicecode == null || this.getinvoicecode == "" || this.getinvoicecode == '') {
        this.toastr.error(this.messagesService.IM_Containerandinvoicecode, 'Error');
        this.spinner.hide();
        return;
      }
      const data = {
        invoiceCode: invoiceCode,
        containerCode: this.getcontainerCode,
        userID: localStorage.getItem('userid')
      }

      this.dispatchService.GetInvoiceDetail(data).subscribe({
        next: res => {

          if (res?.success == 1) {
            this.Invoiceitemlist(invoiceCode)
            // console.log("this.getInvoicedetail  ", res.data);

            this.getInvoicedetail = res.data;
            this.perferancediliveryservice = this.getInvoicedetail.metrixDTO.sms
            this.totalgross = this.getInvoicedetail.invoiceDetail.totalGross
            this.outerBoxImageUrl = this.getInvoicedetail.invoiceDetail.outerBoxImageUrl
            if (this.getInvoicedetail.isHermesSTDServiceDisabled == false && this.totalWeight <= 15000) {
              this.HermesSTDService = false
              this.HermesLLService = true
            }
            else if (this.getInvoicedetail.isHermesLLServiceDisabled == false && this.totalWeight > 15000 && this.totalWeight <= 30000) {
              this.HermesLLService = false
              this.HermesSTDService = true
            }
            else {
              this.HermesLLService = true
              this.HermesSTDService = true
            }
            //this.HermesSTDService =this.getInvoicedetail.isHermesSTDServiceDisabled
            // this.HermesLLService =this.getInvoicedetail.isHermesLLServiceDisabled

            //this.gostatus=1
            if (this.getcontainerCode != null || this.getcontainerCode != "") {
              this.invoicetype = ShippingInvoiceType.GTP;
            }
            else {
              this.invoicetype = ShippingInvoiceType.FLOOR;
            }

            const invoiceItem = Array.isArray(this.getInvoiceItem) ? this.getInvoiceItem.find((item: any) => item.invoiceCode === this.getinvoicecode) : null;
            if (invoiceItem) {
              invoiceItem.invoiceStatus = 'UnderDispatched';
            }
            this.isreprint = 0
            this.labelCount = 2




            console.log("this.getInvoicedetail.invoiceDetail.totalItems  ", this.getInvoicedetail);
            //Single and Bulk invoices no need to scan the item twice, items once scanned should be ready to generate the labels.
            if (this.getInvoicedetail.invoiceDetail.totalItems === 1 && this.getInvoicedetail.invoiceDetail.isMandatoryScan === false
              && this.getInvoicedetail.invoiceDetail.isSQInvoice === false)
              {
              this.scanItemCode = this.getitemCode;
              this.InvoiceItemListGo();

              this.updateSortedInvoiceItemsScanned();
            }
            else {
              const modal = document.getElementById('myModal')!;
              modal.classList.add('show');
              modal.style.display = 'block';

              setTimeout(() => {
                console.log('Focus on scanItemCode 105');
                document.getElementById('scanItemCode')?.focus();
                this.updateSortedInvoiceItemsScanned();

              }, 105);



              this.spinner.hide();
            }

          }
          else {
            this.spinner.hide();
            this.invoiceCode = '';
            this.toastr.warning(res.message);
          }

        },
        error: error => {
          if (error = 'undefined') {

            console.log('GetInvoiceDetail 1 -> undefined Unknown error');
            this.router.navigate(["/"]);

          }
          let obj = {
            errorMessage: error?.message || 'Unknown error',
            url: error?.url || 'Unknown URL GetInvoiceDetail',
            stack: error?.stack || 'No stack trace available',
          };
          this.adminservice.getfrontloginfo(obj).subscribe({
            next: res => {
              console.log(res);
            }
          });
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
    catch (error) {
      console.log(error);
      this.spinner.hide();
    }

  }
  checkInvoiceItemStatus() {
    try {
      this.spinner.show();

      let Pinvoicecode: any;
      if (this.invoiceCode == null || this.invoiceCode == "" || this.invoiceCode == undefined) {

        if (this.getInvoiceItemscan && this.getInvoiceItemscan.length > 0 && this.activeIndex < this.getInvoiceItemscan.length) {
          Pinvoicecode = this.getInvoiceItemscan[this.activeIndex].invoiceCode;
        } else {
          this.toastr.warning(this.messagesService.IM_Containerandinvoicecode, 'Error');
          this.spinner.hide();
          return;
        }
      }
      else {
        Pinvoicecode = this.invoiceCode
      }

      const invoiceCode = Pinvoicecode;

      const data = {
        invoiceCode: invoiceCode,
        containerCode: this.getcontainerCode,
        isDispatchWithoutBarcodeInvoice: true,
        isPartailManifestProcess: false
      }

      this.dispatchService.checkInvoiceItemStatus(data).subscribe({
        next: res => {

          if (res?.success == 1) {
            //this.Invoiceitemlist(invoiceCode)
            ///this.getInvoicedetail = res.data;
            //this.perferancediliveryservice = this.getInvoicedetail.metrixDTO.sms

            /*if (this.getcontainerCode != null || this.getcontainerCode != "") {
               this.invoicetype = ShippingInvoiceType.GTP;
             }
             else {
               this.invoicetype = ShippingInvoiceType.FLOOR;
             }
 
             const invoiceItem = Array.isArray(this.getInvoiceItem) ? this.getInvoiceItem.find((item: any) => item.invoiceCode === this.getinvoicecode) : null;
             if (invoiceItem) {
               invoiceItem.invoiceStatus = 'UnderDispatched';
             }*/

            this.getmarkInvoiceItemToSQ = res.data.map((item: any) => ({
              ...item,
              status: item.status || 0, // Add status property with default value 0 if not present
              scanqty: item.scanqty || 0 // Add scanqty property with default value 0 if not present
            }));
            const modal = document.getElementById('myInvoiceitemstatus')!;//myModal')!;
            modal.classList.add('show');
            modal.style.display = 'block';
            this.spinner.hide();
          }
          else {
            this.spinner.hide();
            this.toastr.warning(res.message);
          }

        },
        error: error => {
          if (error = 'undefined') {

            console.log('checkInvoiceItemStatus 1 -> undefined Unknown error');
            this.router.navigate(["/"]);
          }
          let obj = {
            errorMessage: error?.message || 'Unknown error',
            url: error?.url || 'Unknown URL checkInvoiceItemStatus',
            stack: error?.stack || 'No stack trace available',
          };
          this.adminservice.getfrontloginfo(obj).subscribe({
            next: res => {
              console.log(res);
            }
          });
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
    catch (error) {
      console.log(error);
      this.spinner.hide();
    }
  }
  InvoiceitemstatusGo() {
    let itemFound = false;
    let tk = false
    if (this.scanItemCodeIIS == null || this.scanItemCodeIIS == "") {
      this.toastr.warning('Please enter item code');
      return;
    }
    for (let item of this.getmarkInvoiceItemToSQ) {
      if (item.stockCode === this.scanItemCodeIIS) {
        tk = true;
        if (item.status == 1) {
          this.toastr.warning('Item already scanned');
        }
        else {

          item.scanqty = 1;
          item.status = 1;
          this.updateSortedInvoiceItems();

          /*if (this.Checkreturnlabelprintstatus == 0) {

            if(this.getInvoicedetail.isReturnLabelPrint == true)
              {this.GetReturnLabel()
                
              }
            this.GetDispatchNote()
            this.Checkreturnlabelprintstatus = 1;
          }*/

        }
        this.scanItemCodeIIS = '';
        itemFound = true;
        break; // Exit the loop after finding the matching item
      }
      else {
        //this.toastr.warning('Item not found');
      }
    }

    if (tk == false) {
      console.log('Item not found in the list 1');
      this.toastr.warning('Item not found');
      this.scanItemCodeIIS = '';
    }
    tk == false
    this.checkAndCloseInvoiceitemsModal();


  }
  /*
    generateNewInvoice() {
  
      if (this.isProcessingInvoice) return; // Prevent multiple clicks
      this.isProcessingInvoice = true;
      try {
  
        if (Array.isArray(this.getInvoiceItemdetail)) {
          const stockCodes = this.getInvoiceItemdetail
            .filter((item: any) => item.sqValidationsStatus === 0)
            .map((item: any) => item.stockCode);
          if (stockCodes.length > 0) {
            this.toastr.warning(`Unable to generate new invoice for stock codes: ${stockCodes.join(', ')}`);
          }
        }
  
        const selectedItems = this.getInvoiceItemdetail.filter((item: any) => item.status === 0);
  
        if (selectedItems.length === 0) {
          this.toastr.warning('No items selected for processing.');
          return;
        }
        const hasAtLeastOneScannedItem = this.getInvoiceItemdetail.some((item: any) => item.status === 1);
  
        if (!hasAtLeastOneScannedItem) {
          this.toastr.warning('At least one item should be scanned .');
          return
        }
  
        selectedItems.forEach((item: any) => {
          const data = {
            invoices: [
              {
                select: true,
                invoiceCode: this.getinvoicecode, // Replace with actual data if available
                stockCode: item.stockCode,
                sqQuantity: item.qty,
                sopM_ID: item.sopM_ID,
                sopD_ID: item.sopD_ID
              }
            ],
            invoiceCode: this.getinvoicecode, // Replace with actual invoice code
            isDispatchWithoutBarcodeInvoice: true
          };
  
          const stockCode = item.stockCode
  
          this.markInvoiceItemToSQ(data, stockCode);
        });
  
      } finally {
        setTimeout(() => {
          this.isProcessingInvoice = false; // Re-enable after some delay
        }, 500);
      }
    }
    */

  generateNewInvoice() {

    if (this.isProcessingInvoice) return; // Prevent multiple clicks
    this.isProcessingInvoice = true;
    try {

      if (Array.isArray(this.getInvoiceItemdetail)) {
        const stockCodes = this.getInvoiceItemdetail
          .filter((item: any) => item.sqValidationsStatus === 0)
          .map((item: any) => item.stockCode);
        if (stockCodes.length > 0) {
          this.toastr.warning(`Unable to generate new invoice for stock codes: ${stockCodes.join(', ')}`);
        }
      }

      const selectedItems = this.getInvoiceItemdetail.filter((item: any) => item.status === 0);

      if (selectedItems.length === 0) {
        this.toastr.warning('No items selected for processing.');
        return;
      }
      const hasAtLeastOneScannedItem = this.getInvoiceItemdetail.some((item: any) => item.status === 1);

      if (!hasAtLeastOneScannedItem) {
        this.toastr.warning('At least one item should be scanned .');
        return
      }


      //Here’s the rewritten code

      const invoices = selectedItems.map((item: any) => ({
        select: true,
        invoiceCode: this.getinvoicecode, // Replace with actual data if available
        stockCode: item.stockCode,
        sqQuantity: item.qty,
        sopM_ID: item.sopM_ID,
        sopD_ID: item.sopD_ID
      }));

      const data = {
        invoices,
        invoiceCode: this.getinvoicecode, // Replace with actual invoice code
        isDispatchWithoutBarcodeInvoice: true
      };



      this.markInvoiceItemToSQ(data);

    } finally {
      setTimeout(() => {
        this.isProcessingInvoice = false; // Re-enable after some delay
      }, 500);
    }
  }

  markInvoiceItemToSQ(dataItemToSQ: any) {


    if (this.ismarkInvoiceItemToSQ) return; // Prevent multiple clicks
    this.ismarkInvoiceItemToSQ = true;

    //console.log('markInvoiceItemToSQ called with data:', dataItemToSQ);

    try {
      this.spinner.show();
      this.dispatchService.markInvoiceItemToSQ(dataItemToSQ).subscribe({
        next: res => {




          if (res?.success == 1) {

            // this.getInvoiceItemdetail = this.getInvoiceItemdetail.filter(
            //   (item: any) => item.stockCode !== stockCode
            // );


            // Remove all items whose stockCodes are in data.invoices
            const stockCodes = dataItemToSQ.invoices.map((inv: any) => inv.stockCode);
            this.getInvoiceItemdetail = this.getInvoiceItemdetail.filter(
              (item: any) => !stockCodes.includes(item.stockCode)
            );
            // console.log('Updated getInvoiceItemdetail:', this.getInvoiceItemdetail);
            const totalWeight = this.getInvoiceItemdetail.reduce((sum: number, item: any) => sum + item.itemWeight, 0);
            this.totalWeight = totalWeight;
            this.prevoiustotalWeight = totalWeight
            this.totalWeightInput = Math.round(totalWeight);
            const systemWeight = this.getInvoiceItemdetail.reduce((sum: number, item: any) => sum + item.packetWt, 0);
            this.systemWeight = Math.round(systemWeight);

            //synchronize the invoice item list
            let Pinviocecode: any;
            if (this.invoiceCode == null || this.invoiceCode == "" || this.invoiceCode == undefined) {

              if (this.getInvoiceItemscan && this.getInvoiceItemscan.length > 0 && this.activeIndex < this.getInvoiceItemscan.length) {
                Pinviocecode = this.getInvoiceItemscan[this.activeIndex].invoiceCode;
              } else {
                this.toastr.warning(this.messagesService.IM_Containerandinvoicecode, 'Error');
                this.spinner.hide();
                return;
              }
            }
            else {
              Pinviocecode = this.invoiceCode
            }

            const invoiceCode = Pinviocecode;
            this.getinvoicecode = invoiceCode

            if (this.getinvoicecode == null || this.getinvoicecode == "" || this.getinvoicecode == '') {
              this.toastr.error(this.messagesService.IM_Containerandinvoicecode, 'Error');
              this.spinner.hide();
              return;
            }
            const data = {
              invoiceCode: invoiceCode,
              containerCode: this.getcontainerCode,
              userID: localStorage.getItem('userid')
            }
            this.dispatchService.GetInvoiceDetail(data).subscribe({
              next: res => {

                if (res?.success == 1) {
                  this.totalgross = res.data.invoiceDetail.totalGross
                  this.outerBoxImageUrl = res.data.invoiceDetail.outerBoxImageUrl
                  this.getInvoicedetail.isReturnLabelPrint = res.data.invoiceDetail.isReturnLabelPrint
                  if (this.hasRole('DispatchWithoutBarcode')) {
                    if (this.Checkreturnlabelprintstatus == 0) {

                      if (this.getInvoicedetail.isReturnLabelPrint == true) {
                        this.GetReturnLabel()

                      }
                      this.GetDispatchNote()
                      this.Checkreturnlabelprintstatus = 1;
                    }
                  }
                  this.checkAndCloseModal();
                }
                else {
                  this.toastr.warning(res.message);
                }
              }
            });







            this.spinner.hide();
          }
          else {
            this.spinner.hide();
            this.toastr.warning(res.message);
          }

        },
        error: error => {
          if (error = 'undefined') {

            console.log('markInvoiceItemToSQ 1 -> undefined Unknown error');
            this.router.navigate(["/"]);
          }
          let obj = {
            errorMessage: error?.message || 'Unknown error',
            url: error?.url || 'Unknown URL markInvoiceItemToSQ',
            stack: error?.stack || 'No stack trace available',
          };
          this.adminservice.getfrontloginfo(obj).subscribe({
            next: res => {
              console.log(res);
            }
          });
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
    catch (error) {
      console.log(error);
      this.spinner.hide();

    }
    finally {
      setTimeout(() => {
        this.ismarkInvoiceItemToSQ = false; // Re-enable after some delay
      }, 500);
    }
  }




  checkAndCloseInvoiceitemsModal() {
    const allScanned = this.getmarkInvoiceItemToSQ.every((item: any) => item.status === 1);
    if (allScanned) {

      //this.ischeckprinting = 1;
      this.automaticcloseInvoiceItem = 1;
      //this.insertcontainerlog(this.getcontainerCode ,this.getinvoicecode,ShippingJourneyStep.ScanInvoiceItem,ShippingJourneyStep.ScanInvoiceItem,"ScanInvoiceItem",this.invoicetype)
      this.closeInvoiceitemstatus();

    }
  }

  Invoiceitemlist(invoiceCode: string) {

    try {
      {
        this.spinner.show();

        this.getinvoicecode = invoiceCode
        const data = {
          invoiceCode: invoiceCode
        }
        this.dispatchService.GetInvoiceItem(data).subscribe({
          next: res => {

            if (res?.success == 1) {
              this.getInvoiceItemdetail = res.data.map((item: any) => {
                const newItem = { ...item, status: 0, scanqty: 0, packagestatus: 0 };
                if (!newItem.isPackageAvailable) {
                  newItem.packagestatus = 1;
                }
                return newItem;
              });

              this.ischeckprinting = 0;
              const totalWeight = this.getInvoiceItemdetail.reduce((sum: number, item: any) => sum + item.itemWeight, 0);
              this.totalWeight = totalWeight;
              this.prevoiustotalWeight = totalWeight
              this.totalWeightInput = Math.round((totalWeight === 0) ? 1 : totalWeight); //totalWeight;
              const systemWeight = this.getInvoiceItemdetail.reduce((sum: number, item: any) => sum + item.packetWt, 0);
              this.systemWeight = Math.round(systemWeight);
              const sqvalidationcount = Array.isArray(this.getInvoiceItemdetail) ? this.getInvoiceItemdetail.filter((item: any) => item.sqValidationsStatus === 1).length : 0;

              if (sqvalidationcount > 1) {
                this.hideSQquantity = 1;
                //hideRescanitemorenterquantity
              }


              setTimeout(() => {
                console.log('Focus on scanItemCode 106');
                document.getElementById('scanItemCode')?.focus();
                this.updateSortedInvoiceItemsScanned();
              }, 106);


              this.spinner.hide();

              //TJC2022-2135 set focus back to the container code input field

            }
            else {
              this.spinner.hide();
              this.toastr.warning(res.message);
              return;
            }
          },
          error: error => {
            if (error = 'undefined') {
              console.log('Invoiceitemlist 1 -> undefined Unknown error');
              this.router.navigate(["/"]);
            }
            let obj = {
              errorMessage: error?.message || 'Unknown error',
              url: error?.url || 'Unknown URL Invoiceitemlist',
              stack: error?.stack || 'No stack trace available',
            };
            this.adminservice.getfrontloginfo(obj).subscribe({
              next: res => {
                console.log(res);
              }
            });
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


  onTotalWeightChange(newWeight: number): void {


    if (newWeight != null) {
      if (this.getinvoicecode == null || this.getinvoicecode == "" || this.getinvoicecode == '') {
        this.toastr.error(this.messagesService.IM_Containerandinvoicecode, 'Error');

        return;
      }
      if (!this.messagesService.vardecimal.test(newWeight.toString())) {
        this.toastr.warning(this.messagesService.IM_valid_decimal);

        return;
      }


    }


    this.totalWeight = newWeight;
    if (this.getInvoicedetail.isHermesSTDServiceDisabled == false && this.totalWeight <= 15000) {
      this.HermesSTDService = false
      this.HermesLLService = true
    }
    else if (this.getInvoicedetail.isHermesLLServiceDisabled == false && this.totalWeight > 15000 && this.totalWeight <= 30000) {
      this.HermesLLService = false
      this.HermesSTDService = true
    }
    else {
      this.HermesLLService = true
      this.HermesSTDService = true
    }


  }

  updateTotalInvoice(): void {
    this.gettotalinvoice = this.getInvoiceItem.map((item: any) => ({
      invoiceCode: item.invoiceCode,
      status: item.status ?? 0
    }));
  }

  blockDecimal(event: KeyboardEvent) {
    if (event.key === '.' || event.key === ',') {
      event.preventDefault(); // Block decimal/comma
    }
  }

  onEnter(event: any, entertype: any) {
    if (event.key === 'Enter' && entertype == 'GetContainerInvoices') {
      this.GetContainerInvoices();
    }
    if (event.key === 'Enter' && entertype == 'InvoiceItemListGo') {
      this.InvoiceItemListGo();
    }
    if (event.key === 'Enter' && entertype == 'RescanitemorenterquantityGo') {
      this.RescanitemorenterquantityGo();
    }
    if (event.key === 'Enter' && entertype == 'Getitemcode') {
      this.Getitemcode();

    }
  }


  onEnterGO(event: KeyboardEvent, goButton: HTMLButtonElement): void {
    if (event.key === 'Enter') {
      goButton.click();
    }
  }

  /*updateActiveIndex(event: any) {
    this.activeIndex = event.to;
    this.setFocus();

  }*/
  prevCarouselItem() {



    // get current input value
    const currentInput = this.invoiceInputs.toArray()[this.activeIndex]?.nativeElement;
    const currentinvoice = currentInput?.value;

    const invoiceItem = Array.isArray(this.getInvoiceItem) ? this.getInvoiceItem.find((item: any) => item.invoiceCode === currentinvoice) : null;
    if (invoiceItem) {
      invoiceItem.status = 2;
      invoiceItem.invoiceStatus = 'NOT PRINTED';
      this.getitemCode = "";
    }

    this.errorInvoice = Array.isArray(this.getInvoiceItem) ? this.getInvoiceItem.filter((item: any) => item.status === 2).length : 0;
    this.remainingInvoices = Array.isArray(this.getInvoiceItem) ? this.getInvoiceItem.filter((item: any) => (item.status === 0 || item.status == null)).length : 0;
    this.Resetafterinvoicescan();



    this.activeIndex = (this.activeIndex - 1 + this.getInvoiceItemscan.length) % this.getInvoiceItemscan.length;
    //this.cdr.detectChanges();
    //console.log('Getitemcode()--getitemCode', this.getInvoiceItemscan);
    this.setFocus();
  }

  nextCarouselItem(callfrom?: number) {


    if (callfrom == 0) {
      // get current input value
      const currentInput = this.invoiceInputs.toArray()[this.activeIndex]?.nativeElement;
      const currentinvoice = currentInput?.value;

      const invoiceItem = Array.isArray(this.getInvoiceItem) ? this.getInvoiceItem.find((item: any) => item.invoiceCode === currentinvoice) : null;
      if (invoiceItem) {
        invoiceItem.status = 2;
        invoiceItem.invoiceStatus = 'NOT PRINTED';
        this.getitemCode = "";
      }

      this.errorInvoice = Array.isArray(this.getInvoiceItem) ? this.getInvoiceItem.filter((item: any) => item.status === 2).length : 0;
      this.remainingInvoices = Array.isArray(this.getInvoiceItem) ? this.getInvoiceItem.filter((item: any) => (item.status === 0 || item.status == null)).length : 0;
      this.Resetafterinvoicescan();
    }


    this.activeIndex = (this.activeIndex + 1) % this.getInvoiceItemscan.length;
    //this.cdr.detectChanges();
    //console.log('Getitemcode()--getitemCode', this.getInvoiceItemscan);
    this.setFocus();
  }
  setFocus() {
    setTimeout(() => {
      if (this.invoiceInputs && this.invoiceInputs.toArray()[this.activeIndex]) {
        this.invoiceInputs.toArray()[this.activeIndex].nativeElement.focus();
      }
    }, 100);

    //TJC2022-2135 set focus back to the container code input field
    setTimeout(() => {
      console.log('Focus on itemCode 102');
      document.getElementById('itemCode')?.focus();
    }, 102);
  }
  Reset() {
    this.insertcontainerlog(this.getcontainerCode, this.getinvoicecode, ShippingJourneyStep.ResetClick, ShippingJourneyStep.ResetClick, "ResetClick", this.invoicetype)

    this.getInvoicedetail = {
      invoiceDetail: {
        systemWeight: 0

      }
    };
    this.totalWeight = 0;
    this.systemWeight = 0;
    this.totalgross = 0;
    this.outerBoxImageUrl = '';
    this.prevoiustotalWeight = 0;
    this.totalWeightInput = 0;
    this.getInvoiceItemdetail = [];
    this.getInvoiceItem = [];
    this.getInvoiceItemscan = [];
    this.getInvoicecontainerItem = [];
    this.activeIndex = 0;
    this.getinvoicecode = '';
    this.getitemCode = "";
    this.getcontainerCode = '';
    this.totalInvoices = 0;
    this.remainingInvoices = 0;
    this.errorInvoice = 0;
    this.scanItemCode = '';
    this.scanItemCodeL1 = '';
    this.scanitemcountL1 = 0;
    this.scanItemCodeL1checker = '';
    this.scanItemCodeL11checker = '';
    this.hideRescanitemorenterquantity = 0;
    this.countchecker = 0
    this.errormsg = '';
    this.fileValue = '';
    this.printerName = '';
    this.fileName = '';
    this.isSavePrintFile = '';
    this.delimiter = '';
    this.print_return_sticker = '';
    this.ischeckprinting = 0;
    this.invoiceCode = '';
    this.Checkreturnlabelprintstatus = 0;
    this.gettotalinvoice = []
    this.automaticclose = 0;
    this.perferancediliveryservice = '';
    this.gostatus = 0;
    this.isreprint = 0
    this.labelCount = 2
    this.hideSQquantity = 0
    this.HermesSTDService = true
    this.HermesLLService = true

    //TJC2022-2135 set focus back to the container code input field
    setTimeout(() => {

      document.getElementById('containerCode')?.focus();
    }, 0);

  }
  Resetafterinvoicescan() {
    this.getInvoicedetail = {
      invoiceDetail: {
        systemWeight: 0
      }
    };
    this.totalWeight = 0;
    this.systemWeight = 0;
    this.totalgross = 0;
    this.outerBoxImageUrl = '';
    this.prevoiustotalWeight = 0;
    this.totalWeightInput = 0;
    this.getInvoiceItemdetail = [];
    //this.getInvoiceItem = [];
    //this.activeIndex = 0;
    this.getinvoicecode = '';
    this.getitemCode = "";
    //this.getcontainerCode = '';
    //this.totalInvoices = 0;
    //this.remainingInvoices = 0;
    //this.errorInvoice = 0;
    this.scanItemCode = '';
    this.scanItemCodeL1 = '';
    this.scanitemcountL1 = 0;
    this.scanItemCodeL1checker = '';
    this.scanItemCodeL11checker = '';
    this.hideRescanitemorenterquantity = 0;
    this.countchecker = 0
    this.errormsg = '';
    this.fileValue = '';
    this.printerName = '';
    this.fileName = '';
    this.isSavePrintFile = '';
    this.delimiter = '';
    this.print_return_sticker = '';
    this.ischeckprinting = 0;
    this.invoiceCode = '';
    this.Checkreturnlabelprintstatus = 0;
    this.perferancediliveryservice = '';
    this.hideSQquantity = 0
    this.HermesSTDService = true
    this.HermesLLService = true


  }
  Resetbeforeinvoicescan() {
    this.getInvoicedetail = {
      invoiceDetail: {
        systemWeight: 0

      }
    };
    this.totalWeight = 0;
    this.systemWeight = 0;
    this.totalgross = 0;
    this.outerBoxImageUrl = '';
    this.prevoiustotalWeight = 0;
    this.totalWeightInput = 0;
    this.getInvoiceItemdetail = [];
    //this.getInvoiceItem = [];
    //this.getInvoiceItemscan = [];
    //this.getInvoicecontainerItem=[];
    //this.activeIndex = 0;
    this.getinvoicecode = '';
    //this.getitemCode = "";
    //this.getcontainerCode = '';
    //this.totalInvoices = 0;
    //this.remainingInvoices = 0;
    //this.errorInvoice = 0;
    this.scanItemCode = '';
    this.scanItemCodeL1 = '';
    this.scanitemcountL1 = 0;
    this.scanItemCodeL1checker = '';
    this.scanItemCodeL11checker = '';
    this.hideRescanitemorenterquantity = 0;
    this.countchecker = 0
    this.errormsg = '';
    this.fileValue = '';
    this.printerName = '';
    this.fileName = '';
    this.isSavePrintFile = '';
    this.delimiter = '';
    this.print_return_sticker = '';
    this.ischeckprinting = 0;
    //this.invoiceCode = "";
    this.Checkreturnlabelprintstatus = 0;
    //this.gettotalinvoice = []
    //this.automaticclose =0;
    this.perferancediliveryservice = '';
    // this.gostatus=0;
    this.hideSQquantity = 0
    this.HermesSTDService = true
    this.HermesLLService = true


  }


  closeModal() {

    this.scanitemcountL1 = 0;
    if (this.automaticclose != 1) {
      const invoiceItem = Array.isArray(this.getInvoiceItem) ? this.getInvoiceItem.find((item: any) => item.invoiceCode === this.getinvoicecode) : null;

      //const invoiceItem = this.getInvoiceItem.find((item: any) => item.invoiceCode === this.getinvoicecode);
      if (invoiceItem) {
        const invoiceIndex = Array.isArray(this.getInvoiceItem)
          ? this.getInvoiceItem.findIndex((item: any) => item.invoiceCode === this.getinvoicecode)
          : -1;

        invoiceItem.status = 2;
        invoiceItem.invoiceStatus = 'NOT PRINTED';
        this.updateSortedInvoiceItems();
        // this.updateStatus(invoiceIndex, 2);


      }
      this.errorInvoice = Array.isArray(this.getInvoiceItem) ? this.getInvoiceItem.filter((item: any) => item.status === 2).length : 0;
      this.remainingInvoices = Array.isArray(this.getInvoiceItem) ? this.getInvoiceItem.filter((item: any) => (item.status === 0 || item.status == null)).length : 0;



      if (this.invoiceCode != "") {
        this.Reset();
      }
    }

    const modal = document.getElementById('myModal')!;
    modal.classList.remove('show');
    modal.style.display = 'none';


    const backdrop = document.querySelector('.modal-backdrop');
    if (backdrop) {
      backdrop.remove();
    }


    document.body.classList.remove('modal-open');
    document.body.style.overflow = '';
  }
  closeInvoiceitemstatus() {
    this.scanitemcountL1 = 0;


    const modal = document.getElementById('myInvoiceitemstatus')!;
    modal.classList.remove('show');
    modal.style.display = 'none';


    const backdrop = document.querySelector('.modal-backdrop');
    if (backdrop) {
      backdrop.remove();
    }


    document.body.classList.remove('modal-open');
    document.body.style.overflow = '';
    if (this.automaticcloseInvoiceItem == 1) {
      this.GetInvoiceDetail();
    }
  }

  checkAndCloseModal() {
    const allScanned = this.getInvoiceItemdetail.every((item: any) => item.status === 1);
    if (allScanned) {
      const allScannedpackage = this.getInvoiceItemdetail.every((item: any) => item.packagestatus == 1 || item.mandatoryScan == 0);
      if (allScannedpackage) {
        this.ischeckprinting = 1;
        this.automaticclose = 1;
        this.insertcontainerlog(this.getcontainerCode, this.getinvoicecode, ShippingJourneyStep.ScanInvoiceItem, ShippingJourneyStep.ScanInvoiceItem, "ScanInvoiceItem", this.invoicetype)
        if (this.hasRole('DispatchWithoutBarcode')) {
          if (this.Checkreturnlabelprintstatus == 0) {

            if (this.getInvoicedetail.isReturnLabelPrint == true) {
              this.GetReturnLabel()

            }
            this.GetDispatchNote()
            this.Checkreturnlabelprintstatus = 1;
          }
        }
        this.closeModal();
        //TJC2022-2135 set focus back to the container code input field
        setTimeout(() => {
          document.getElementById('inputtotalWeight')?.focus();
        }, 0);
      }
    }


  }


  InvoiceItemListGo() {
    if (this.isInvoiceItemListGo) return; // Prevent multiple clicks
    this.isInvoiceItemListGo = true;
    try {

      setTimeout(() => {
        if (!this.scanItemCode) {
          this.toastr.warning('Please enter item code');
          return;
        }

        // console.log('InvoiceItemListGo: Start', this.scanItemCode);

        let matched = false;

        // 1️⃣ Try matching by stockCode or eanCode
        const matchedItem = this.getInvoiceItemdetail.find(
          (item: any) =>
            item.stockCode === this.scanItemCode ||
            item.eanCode === this.scanItemCode
        );

        if (matchedItem) {
          matched = true;
          // console.log('Matched Item:', matchedItem.stockCode);

          if (matchedItem.status === 1) {
            this.toastr.warning('Item already scanned');
          }
          else if (matchedItem.pickedstatus !== 1 && matchedItem.qty === 1) {
            this.toastr.warning('Item not picked');
          }
          else if (matchedItem.pickedstatus !== 1 && matchedItem.qty > 1) {
            this.toastr.warning('All the quantity of this item is not picked.');
          }
          else if (matchedItem.qty > 1) {

            matchedItem.scanqty = 1;
            this.scanitemcountL1 = 1;

            this.maxordercount = this.maxordercount + 1;
            matchedItem.dispalyOrder = this.maxordercount;

            this.hideRescanitemorenterquantity = 1;
            this.countchecker = matchedItem.qty - this.scanitemcountL1;
            this.scanItemCodeL1checker = this.scanItemCode;
            this.scanItemCodeL11checker =
              matchedItem.eanCode === this.scanItemCode
                ? matchedItem.stockCode
                : matchedItem.eanCode;

            setTimeout(() => {
              this.scanItemCodeL1Input.nativeElement.focus();
            }, 0);
            this.updateSortedInvoiceItems();
            this.updateSortedInvoiceItemsScanned();
          }
          else {
            matchedItem.scanqty = 1;
            matchedItem.status = 1;

            this.maxordercount = this.maxordercount + 1;
            matchedItem.dispalyOrder = this.maxordercount;

            this.updateSortedInvoiceItems();
            this.updateSortedInvoiceItemsScanned();
            // console.log('InvoiceItemListGo Item completed:', matchedItem.stockCode);
            if (!this.hasRole('DispatchWithoutBarcode') &&
              this.Checkreturnlabelprintstatus === 0) {

              if (this.getInvoicedetail.isReturnLabelPrint) {
                this.GetReturnLabel();
              }
              this.GetDispatchNote();
              this.Checkreturnlabelprintstatus = 1;
            }
          }

          this.scanItemCode = '';
        }

        // 2️⃣ Try matching by packageBarCode (only if not already matched)
        if (!matched) {
          const matchingPackages = this.getInvoiceItemdetail.filter(
            (item: any) => item.packageBarCode === this.scanItemCode
          );

          if (matchingPackages.length > 0) {
            matched = true;
            // console.log('Matched Package:', this.scanItemCode);

            const allPackagesScanned = matchingPackages.every(
              (itm: any) => itm.packagestatus === 1
            );

            if (allPackagesScanned) {
              this.toastr.warning('Item already scanned');
            } else {
              const packageToScan = matchingPackages.find(
                (itm: any) => itm.packagestatus === 0
              );
              if (packageToScan) {
                packageToScan.packagestatus = 1;

                if (!this.hasRole('DispatchWithoutBarcode') &&
                  this.Checkreturnlabelprintstatus === 0) {

                  if (this.getInvoicedetail.isReturnLabelPrint) {
                    this.GetReturnLabel();
                  }
                  this.GetDispatchNote();
                  this.Checkreturnlabelprintstatus = 1;
                }
              }
            }

            this.scanItemCode = '';
          }
        }

        // 3️⃣ If nothing matched
        if (!matched) {
          if (this.getInvoicedetail.invoiceDetail.totalItems === 1 && this.getInvoicedetail.invoiceDetail.isMandatoryScan === false) {
            console.log('Item not found in the list 2 if');
            // this.toastr.warning('Item not found');
            // this.scanItemCode = '';
          }
          else {
            console.log('Item not found in the list 2 else');
            this.toastr.warning('Item not found');
            this.scanItemCode = '';
          }
        }

        this.checkAndCloseModal();
        console.log('InvoiceItemListGo: END');
      }, 99);

    } finally {
      setTimeout(() => {
        this.isInvoiceItemListGo = false; // Re-enable after some delay

      }, 200);
    }
    this.updateSortedInvoiceItemsScanned();
  }

  /*
    InvoiceItemListGo() {
      setTimeout(() => {
        let itemFound = false;
        let tk = false
        if (this.scanItemCode == null || this.scanItemCode == "") {
          this.toastr.warning('Please enter item code');
          return;
        }
  
        console.log('InvoiceItemListGo: Start');
        console.log('this.scanItemCode:', this.scanItemCode);
  
        for (let item of this.getInvoiceItemdetail) {
          if (item.stockCode === this.scanItemCode || item.eanCode === this.scanItemCode) {
  
            console.log('item.stockCode:', item.stockCode);
            tk = true;
            if (item.status == 1) {
              this.toastr.warning('Item already scanned');
            }
            else if (item.pickedstatus != 1 && item.qty == 1) {
              this.toastr.warning('Item not picked');
  
            }
            else if (item.pickedstatus != 1 && item.qty > 1) {
              this.toastr.warning('All the quantity of this item is not picked.');
            }
            else if (item.qty > 1) {
              console.log('item.scanqty:', item.scanqty);
              item.scanqty = 1;
              this.scanitemcountL1 = 1
  
              this.hideRescanitemorenterquantity = 1
              this.countchecker = (item.qty - this.scanitemcountL1)
              this.scanItemCodeL1checker = this.scanItemCode;
              this.scanItemCodeL11checker = (item.eanCode === this.scanItemCode) ? item.stockCode : item.eanCode;;
              setTimeout(() => {
                this.scanItemCodeL1Input.nativeElement.focus();
              }, 0);
  
              
            }
            else {
  
              item.scanqty = 1;
              item.status = 1;
              if (!this.hasRole('DispatchWithoutBarcode')) {
                if (this.Checkreturnlabelprintstatus == 0) {
  
                  if (this.getInvoicedetail.isReturnLabelPrint == true) {
                    this.GetReturnLabel()
  
                  }
                  this.GetDispatchNote()
                  this.Checkreturnlabelprintstatus = 1;
                }
              }
  
            }
            this.scanItemCode = '';
            itemFound = true;
            break; // Exit the loop after finding the matching item
          }
          else if (item.packageBarCode === this.scanItemCode) {
            console.log('item.packageBarCode:', item.packageBarCode);
            tk = true
            const matchingItems = this.getInvoiceItemdetail.filter(
              (itm: any) => itm.packageBarCode === this.scanItemCode
            );
            const allPackagesScanned = matchingItems.every(
              (itm: any) => itm.packagestatus === 1
            );
  
            if (allPackagesScanned) {
              this.scanItemCode = '';
              this.toastr.warning('Item already scanned');
            } else {
              const packageToScan = matchingItems.find(
                (itm: any) => itm.packagestatus === 0
              );
              if (packageToScan) {
                packageToScan.packagestatus = 1;
                this.scanItemCode = '';
                if (!this.hasRole('DispatchWithoutBarcode')) {
                  if (this.Checkreturnlabelprintstatus == 0) {
  
                    if (this.getInvoicedetail.isReturnLabelPrint == true) {
                      this.GetReturnLabel()
  
                    }
                    this.GetDispatchNote()
                    this.Checkreturnlabelprintstatus = 1;
                  }
                }
              }
            }
          }
          else {
            //this.toastr.warning('Item not found');
          }
        }
  
        if (tk == false) {
          this.toastr.warning('Item not found');
          this.scanItemCode = '';
        }
        tk == false
        //this.toastr.warning('Item not found');
        this.checkAndCloseModal();
        console.log('InvoiceItemListGo: END');
      }, 99);
    }
  */

  RescanitemorenterquantityGo() {

    if (this.isRescanitemorenterquantityGo) return; // Prevent multiple clicks
    this.isRescanitemorenterquantityGo = true;
    try {
      setTimeout(() => {
        console.log('RescanitemorenterquantityGo: START');
        this.errormsg = '';

        const code = this.scanItemCodeL1?.trim();
        if (!code) {
          this.toastr.warning('Please enter item code or quantity');
          return;
        }

        // 1️⃣ Handle rescan of same item
        if (code === this.scanItemCodeL1checker || code === this.scanItemCodeL11checker) {
          const matchedItem = this.getInvoiceItemdetail.find(
            (item: any) => item.stockCode === code || item.eanCode === code
          );

          if (!matchedItem) {
            this.showItemNotFound();
            return;
          }

          this.scanitemcountL1 += 1;
          this.countchecker = matchedItem.qty - this.scanitemcountL1;

          if (this.scanitemcountL1 === matchedItem.qty) {
            this.markItemComplete(matchedItem);
          }

          this.checkAndCloseModal();
          this.updateSortedInvoiceItemsScanned();
          return;
        }

        // 2️⃣ Handle quantity entry (numeric values)
        const qty = Number(code);
        if (qty >= 1 && qty <= 999) {
          const matchedItem = this.getInvoiceItemdetail.find(
            (item: any) => item.stockCode === this.scanItemCodeL1checker || item.eanCode === this.scanItemCodeL1checker
          );

          if (!matchedItem) {
            this.showItemNotFound();
            return;
          }

          if (this.scanitemcountL1 + qty > matchedItem.qty) {
            this.errormsg = 'Invalid Quantity';
            this.toastr.warning('Invalid quantity');
            this.scanItemCodeL1 = '';
            return;
          }

          this.scanitemcountL1 += qty;
          this.countchecker = matchedItem.qty - this.scanitemcountL1;

          if (this.scanitemcountL1 === matchedItem.qty) {
            this.markItemComplete(matchedItem);
          }

          this.checkAndCloseModal();
          return;
        }

        // 3️⃣ Handle invalid input
        this.showItemNotFound();

        console.log('RescanitemorenterquantityGo: END');
      }, 99);
      this.updateSortedInvoiceItemsScanned();
    } finally {
      setTimeout(() => {
        this.isRescanitemorenterquantityGo = false; // Re-enable after some delay
        this.scanItemCodeL1 = '';
        this.scanItemCode = '';
        this.updateSortedInvoiceItemsScanned();
      }, 200);
    }
  }

  // ✅ Helper: Mark an item as fully scanned
  private markItemComplete(item: any) {
    item.scanqty = this.scanitemcountL1;
    item.status = 1;
    //console.log('RescanitemorenterquantityGo markItemComplete Item completed:', item.stockCode);
    this.updateSortedInvoiceItems();

    if (!this.hasRole('DispatchWithoutBarcode') && this.Checkreturnlabelprintstatus === 0) {
      if (this.getInvoicedetail.isReturnLabelPrint) {
        this.GetReturnLabel();
      }
      this.GetDispatchNote();
      this.Checkreturnlabelprintstatus = 1;
    }

    // Reset after completion
    this.scanItemCodeL1 = '';
    this.scanItemCode = '';
    this.hideRescanitemorenterquantity = 0;
    this.scanItemCode = '';
    this.scanitemcountL1 = 0;

    this.errormsg = '';
  }

  // ✅ Helper: Show not found warning
  private showItemNotFound() {
    console.log('Item not found in the list 3');
    this.scanItemCodeL1 = '';
    this.scanItemCode = '';
    this.errormsg = 'Item not found';
    this.toastr.warning('Item not found');
  }



  /*
    RescanitemorenterquantityGo() {
      //let itemcount = 0;
      setTimeout(() => {
        console.log('RescanitemorenterquantityGo: START');
        this.errormsg = '';
        if (this.scanItemCodeL1 == null || this.scanItemCodeL1 == "") {
          this.toastr.warning('Please enter item code or quantity');
          return;
        }
        if (this.scanItemCodeL1 === this.scanItemCodeL1checker || this.scanItemCodeL1 === this.scanItemCodeL11checker) {
          for (let item of this.getInvoiceItemdetail) {
            console.log('item.stockCode ', item.stockCode);
            console.log('this.scanItemCodeL1 ', this.scanItemCodeL1);
            if (item.stockCode === this.scanItemCodeL1 || item.eanCode === this.scanItemCodeL1) {
              this.scanitemcountL1 = this.scanitemcountL1 + 1
  
              this.countchecker = (item.qty - this.scanitemcountL1)
              if (this.scanitemcountL1 == item.qty) {
                item.scanqty = this.scanitemcountL1;
                item.status = 1;
                console.log('item.status 1', item.stockCode);
                if (!this.hasRole('DispatchWithoutBarcode')) {
                  if (this.Checkreturnlabelprintstatus == 0) {
  
                    if (this.getInvoicedetail.isReturnLabelPrint == true) {
                      this.GetReturnLabel()
  
                    }
                    this.GetDispatchNote()
                    this.Checkreturnlabelprintstatus = 1;
                  }
                }
                this.hideRescanitemorenterquantity = 0;
                this.scanItemCode = '';
                this.scanitemcountL1 = 0;
                this.scanItemCodeL1 = '';
                this.errormsg = '';
  
                //this.closeModal()
                // this.toastr.warning('Item already scanned');
              }
  
  
              // break; 
            }
  
            //console.log(this.scanItemCodeL1);
          }
          this.checkAndCloseModal();
        }
        else if (this.scanItemCodeL1 >= 1 && this.scanItemCodeL1 <= 999) {
  
          for (let item of this.getInvoiceItemdetail) {
            console.log('item.stockCode 1', item.stockCode);
            console.log('this.scanItemCodeL1 1', this.scanItemCodeL1);
            if (item.stockCode === this.scanItemCodeL1checker || item.eanCode === this.scanItemCodeL1checker) {
  
  
              if ((this.scanitemcountL1 + parseInt(this.scanItemCodeL1)) > item.qty) {
                this.scanItemCodeL1 = '';
                this.errormsg = 'Invaild Quantity';
                this.toastr.warning('invaild quantity');
                return;
              }
              this.scanitemcountL1 = this.scanitemcountL1 + parseInt(this.scanItemCodeL1)
              this.countchecker = (item.qty - this.scanitemcountL1)
              if (this.scanitemcountL1 == item.qty) {
                item.scanqty = this.scanitemcountL1;
                item.status = 1;
                console.log('item.status 1', item.stockCode);
                if (!this.hasRole('DispatchWithoutBarcode')) {
                  if (this.Checkreturnlabelprintstatus == 0) {
  
                    if (this.getInvoicedetail.isReturnLabelPrint == true) {
                      this.GetReturnLabel()
  
                    }
  
                    this.GetDispatchNote()
                    this.Checkreturnlabelprintstatus = 1;
                  }
                }
                this.hideRescanitemorenterquantity = 0;
                this.scanItemCode = '';
                this.scanitemcountL1 = 0;
                this.scanItemCodeL1 = '';
                this.errormsg = '';
  
  
                //this.closeModal()
                // this.toastr.warning('Item already scanned');
              }
  
  
              // break;
            }
  
            // console.log(this.scanItemCodeL1);
          }
          this.checkAndCloseModal();
        }
        else {
          this.scanItemCodeL1 = '';
          this.errormsg = 'Item not found';
          this.toastr.warning('Item not found');
          this.scanItemCode = '';
        }
  
        this.scanItemCodeL1 = '';
        console.log('RescanitemorenterquantityGo: END');
      }, 99);
    }
  
  */




  /* Insert Logs */
  /*insertinvoicelog() {
    try {
  
  
      //let temptgetcontainerCode = this.getcontainerCode;
      this.spinner.show();
      const data: any = {
        shippingJourneys: [
          {
            invoiceCode: this.invoiceCode,
            containerCode: 'string', // Replace with actual value
            step: 0,
            stepSequence: 0,
            stepValue: 'string', // Replace with actual value
            executionTime: new Date().toISOString(),
            machineName: 'string', // Replace with actual value
            userID: 0, // Replace with actual value
            invoiceType: 1,
            status: 0
          }
        ]
      };
  
      this.dispatchService.insertinvoicelog(data).subscribe({
        next: res => {
  
          if (res?.success == 1) {
            //this.getInvoiceItem=res.data.containerInvoices;
            //this.totalInvoices=res.data.containerInvoiceInfo.totalInvoices;
            //this.remainingInvoices=res.data.containerInvoiceInfo.remainingInvoices;
            //this.errorInvoice=res.data.containerInvoiceInfo.errorInvoice;
            // this.getcontainerCode=temptgetcontainerCode 
  
            // this.toastr.success(resp.message)
            this.spinner.hide();
  
          }
          else {
            this.spinner.show();
            this.toastr.warning(res.message);
            this.spinner.hide();
          }
  
        },
        error: error => {
          let obj = {
            RequestIP: "",
            ErrorMessage: error.message,
            url: error.url,
            Stack: error?.stack,
          };
          //this.adminservice.getfrontloginfo(obj).subscribe((res) => {
          // console.log(res);
          //});
          if (error.status == 400) {
            console.log(error.statusText);
          } else {
            console.log('Error');
          }
        }
      }
      );
  
    }
    catch (error) {
      this.spinner.hide();
    }
  }*/
  insertcontainerlog(containerCode: string, invoiceCode: string, step: number, stepSequence: number, stepValue: string, invoiceType: number) {
    try {

      //let temptgetcontainerCode = this.getcontainerCode;
      this.spinner.show();
      const data: any = {

        shippingJourneys: [
          {
            invoiceCode: invoiceCode,// "",
            containerCode: containerCode,//"MM-00014",
            step: step, //1,
            stepSequence: stepSequence, //1,
            stepValue: stepValue, //"ScanContainer",
            machineName: localStorage.getItem('hostname'), // "VGLLPT",
            userID: localStorage.getItem('userid'), // 4489,
            executionTime: new Date().toISOString(),
            invoiceType: invoiceType// 1
          }
        ]
      };



      this.dispatchService.insertinvoicelog(data).subscribe({
        next: res => {

          if (res?.success == 1) {

            this.spinner.hide();

          }
          else {
            //this.spinner.show();
            this.toastr.warning(res.message);
            this.spinner.hide();
          }

        },
        error: error => {
          if (error = 'undefined') {

            console.log('insertcontainerlog 1 -> undefined Unknown error');
            this.router.navigate(["/"]);
          }
          let obj = {
            errorMessage: error?.message || 'Unknown error',
            url: error?.url || 'Unknown URL insertcontainerlog',
            stack: error?.stack || 'No stack trace available',
          };
          this.adminservice.getfrontloginfo(obj).subscribe({
            next: res => {
              console.log(res);
            }
          });
          if (error.status == 400) {
            console.log(error.statusText);
          } else {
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





  GetReturnLabel(event?: Event) {
    try {
      if (event) {
        event.preventDefault(); // Prevent the default behavior of the anchor tag
      }

      const data = {
        invoiceCode: this.getinvoicecode,
        containerCode: this.getcontainerCode,

      }

      //this.spinner.show();
      this.dispatchService.GetReturnLabel2(data).subscribe({
        //this.dispatchService.GetInvoiceDetail(data).subscribe({
        next: res => {

          if (res?.success == 1) {


            this.fileValue = res.data.fileValue;
            this.printerName = res.data.printerName;
            this.fileName = res.data.fileName
            this.isSavePrintFile = res.data.isSavePrintFile
            this.delimiter = res.data.delimiter

            this.Printinvoices()

            //this.GetDispatchNote()
            this.toastr.success(res.message)
            //this.spinner.hide();

          }
          else {
            //this.spinner.show();
            if (res?.validationErrors && res.validationErrors.length > 0) {
              const validationErrors = res.validationErrors.join(' ');
              this.toastr.error(validationErrors);
            }
            else if (res?.message != "") {
              this.toastr.warning(res.message)
            } else {
              this.toastr.warning("Error generating return label");
            }
            // this.spinner.hide();
          }

        },
        error: error => {
          if (error = 'undefined') {

            console.log('GetReturnLabel 1 -> undefined Unknown error');
            this.router.navigate(["/"]);
          }
          let obj = {
            errorMessage: error?.message || 'Unknown error',
            url: error?.url || 'Unknown URL GetReturnLabel',
            stack: error?.stack || 'No stack trace available',
          };
          this.adminservice.getfrontloginfo(obj).subscribe({
            next: res => {
              console.log(res);
            }
          });
          if (error.status == 400) {
            console.log(error.statusText);
          } else {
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
  GetDispatchNote(event?: Event) {
    try {
      if (event) {
        event.preventDefault(); // Prevent the default behavior of the anchor tag
      }

      const data = {
        invoiceCode: this.getinvoicecode,
        containerCode: this.getcontainerCode,

      }

      //this.spinner.show();
      this.dispatchService.GetDispatchNote(data).subscribe({
        //this.dispatchService.GetInvoiceDetail(data).subscribe({
        next: res => {

          if (res?.success == 1) {


            this.fileValue = res.data.fileValue;
            this.printerName = res.data.printerName;
            this.fileName = res.data.fileName
            this.isSavePrintFile = res.data.isSavePrintFile
            this.delimiter = res.data.delimiter
            /*setTimeout(() => {
              this.Printinvoicesdispatchlabel();
            }, 10000);*/
            this.Printinvoices()

            this.toastr.success(res.message)
            //this.spinner.hide();

          }
          else {
            //this.spinner.show();
            if (res?.validationErrors && res.validationErrors.length > 0) {
              const validationErrors = res.validationErrors.join(' ');
              this.toastr.error(validationErrors);
            }
            else if (res?.message != "") {
              this.toastr.warning(res.message)
            }
            else {
              this.toastr.warning("Error generating dispatch note");
            }
            // this.spinner.hide();
          }

        },
        error: error => {
          if (error = 'undefined') {


            console.log('GetDispatchNote 1 -> undefined Unknown error');
            this.router.navigate(["/"]);
          }
          let obj = {
            errorMessage: error?.message || 'Unknown error',
            url: error?.url || 'Unknown URL GetDispatchNote',
            stack: error?.stack || 'No stack trace available',
          };
          this.adminservice.getfrontloginfo(obj).subscribe({
            next: res => {
              console.log(res);
            }
          });
          if (error.status == 400) {
            console.log(error.statusText);
          } else {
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
  async GetHermesDispatchLabel(value: string, event?: Event) {
    try {
      this.spinner.show();
      if (event) {
        event.preventDefault(); // Prevent the default behavior of the anchor tag
      }

      const data = {
        invoiceCode: this.getinvoicecode,
        totalItems: this.getInvoicedetail.invoiceDetail.totalItems,
        totalWeight: this.totalWeight,
        suggestedServieCode: this.getInvoicedetail.metrixDTO.mCode,
        selectedService: DispatchlabelEnum[value as keyof typeof DispatchlabelEnum],
        hostName: localStorage.getItem('hostname'),
        containerCode: this.getcontainerCode,
        isExist: this.getInvoicedetail.metrixDTO.isExist,
        isReprint: 0,
        reprintlabelcount: 0

      }

      //this.spinner.show();
      this.dispatchService.GetHermesDispatchLabel(data).subscribe({
        next: async res => {

          if (res?.success == 1) {


            this.fileValue = res.data.fileValue;
            this.printerName = res.data.printerName;
            this.fileName = res.data.fileName
            this.isSavePrintFile = res.data.isSavePrintFile
            this.delimiter = res.data.delimiter

            this.Printinvoices()
            if (this.isreprint == 1) {
              await this.delay(5000);

              for (let i = 1; i < this.labelCount; i++) {
                this.GetReprintHermesDispatchLabel('Standard', i);
              }

            }

            const invoiceItem = Array.isArray(this.getInvoiceItem) ? this.getInvoiceItem.find((item: any) => item.invoiceCode === this.getinvoicecode) : null;

            if (invoiceItem) {
              invoiceItem.status = 1;

              invoiceItem.invoiceStatus = 'Dispatched';
              this.updateSortedInvoiceItems();
            }
            const allDispatched = Array.isArray(this.getInvoiceItem) && this.getInvoiceItem.every((item: any) => item.invoiceStatus === 'Dispatched');

            //const allDispatched = Array.isArray(this.getInvoiceItem) ? this.getInvoiceItem.find((item: any) => item.invoiceStatus === 'Dispatched'):null;
            if (allDispatched) {
              this.Reset();
            }
            else {

              this.Resetafterinvoicescan();
              this.nextCarouselItem(1);
            }
            this.errorInvoice = Array.isArray(this.getInvoiceItem) ? this.getInvoiceItem.filter((item: any) => item.status === 2).length : 0;
            this.remainingInvoices = Array.isArray(this.getInvoiceItem) ? this.getInvoiceItem.filter((item: any) => (item.status === 0 || item.status == null)).length : 0;


            //this.errorInvoice = this.getInvoiceItem.filter((item: any) => item.status === 2).length;
            //this.remainingInvoices = this.getInvoiceItem.filter((item: any) => item.status === 0).length;
            this.spinner.hide();
            this.toastr.success(res.message)


            this.GetUserProductivity();

          }
          else {
            //this.spinner.show();
            this.isreprint = 0
            if (res?.validationErrors && res.validationErrors.length > 0) {
              this.spinner.hide();
              const validationErrors = res.validationErrors.join(' ');

              this.toastr.error(validationErrors);
            }
            else if (res?.message != "") {
              this.spinner.hide();
              this.toastr.warning(res.message)
            } else {
              this.spinner.hide();
              this.toastr.warning("Error generating Hermes dispatch label");
            }
            // this.spinner.hide();
          }

        },
        error: error => {
          if (error = 'undefined') {

            console.log('GetHermesDispatchLabel 1 -> undefined Unknown error');
            this.router.navigate(["/"]);
          }
          let obj = {
            errorMessage: error?.message || 'Unknown error',
            url: error?.url || 'Unknown URL GetHermesDispatchLabel',
            stack: error?.stack || 'No stack trace available',
          };
          this.adminservice.getfrontloginfo(obj).subscribe({
            next: res => {
              console.log(res);
            }
          });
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
  GetReprintHermesDispatchLabel1(type: string, event: Event): void {
    event.preventDefault(); // Prevent default behavior

    const modal = document.getElementById('reprintHermesModal')!;//myModal')!;
    modal.classList.add('show');
    modal.style.display = 'block';
  }
  closeReprintHermesModal() {
    const modal = document.getElementById('reprintHermesModal')!;
    modal.classList.remove('show');
    modal.style.display = 'none';


    const backdrop = document.querySelector('.modal-backdrop');
    if (backdrop) {
      backdrop.remove();
    }


    document.body.classList.remove('modal-open');
    document.body.style.overflow = '';
    this.labelCount = 2
  }
  confirmReprintHermes(): void {
    if (this.labelCount < 2 || this.labelCount > 5) {
      alert('Please enter a valid number of labels (2 to 5).');
      return;
    }


    const modal = document.getElementById('reprintHermesModal')!;
    modal.classList.remove('show');
    modal.style.display = 'none';


    const backdrop = document.querySelector('.modal-backdrop');
    if (backdrop) {
      backdrop.remove();
    }


    document.body.classList.remove('modal-open');
    document.body.style.overflow = '';
    this.isreprint = 1
    this.GetHermesDispatchLabel('Standard');




  }
  // Utility function to add a delay
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
  GetReprintHermesDispatchLabel(value: string, count: number) {
    try {
      this.spinner.show();



      const data = {
        invoiceCode: this.getinvoicecode,
        totalItems: this.getInvoicedetail.invoiceDetail.totalItems,
        totalWeight: this.totalWeight,
        suggestedServieCode: this.getInvoicedetail.metrixDTO.mCode,
        selectedService: DispatchlabelEnum[value as keyof typeof DispatchlabelEnum],
        hostName: localStorage.getItem('hostname'),
        containerCode: this.getcontainerCode,
        isExist: this.getInvoicedetail.metrixDTO.isExist,
        isReprint: 1,
        reprintlabelcount: count

      }

      //this.spinner.show();
      this.dispatchService.GetHermesDispatchLabel(data).subscribe({
        next: res => {

          if (res?.success == 1) {


            this.fileValue = res.data.fileValue;
            this.printerName = res.data.printerName;
            this.fileName = res.data.fileName
            this.isSavePrintFile = res.data.isSavePrintFile
            this.delimiter = res.data.delimiter

            this.Printinvoices()
            //const invoiceItem = this.getInvoiceItem.find((item: any) => item.invoiceCode === this.getinvoicecode);
            const invoiceItem = Array.isArray(this.getInvoiceItem) ? this.getInvoiceItem.find((item: any) => item.invoiceCode === this.getinvoicecode) : null;

            if (invoiceItem) {
              invoiceItem.status = 1;
              invoiceItem.invoiceStatus = 'Dispatched';
              this.updateSortedInvoiceItems();
            }
            const allDispatched = Array.isArray(this.getInvoiceItem) && this.getInvoiceItem.every((item: any) => item.invoiceStatus === 'Dispatched');

            //const allDispatched = Array.isArray(this.getInvoiceItem) ? this.getInvoiceItem.find((item: any) => item.invoiceStatus === 'Dispatched'):null;
            if (allDispatched) {
              this.Reset();
            }
            else {

              this.Resetafterinvoicescan()
              this.nextCarouselItem(1);
            }
            this.errorInvoice = Array.isArray(this.getInvoiceItem) ? this.getInvoiceItem.filter((item: any) => item.status === 2).length : 0;
            this.remainingInvoices = Array.isArray(this.getInvoiceItem) ? this.getInvoiceItem.filter((item: any) => (item.status === 0 || item.status == null)).length : 0;

            //this.errorInvoice = this.getInvoiceItem.filter((item: any) => item.status === 2).length;
            //this.remainingInvoices = this.getInvoiceItem.filter((item: any) => item.status === 0).length;
            this.spinner.hide();
            this.toastr.success(res.message)
            this.GetUserProductivity();

          }
          else {
            //this.spinner.show();
            if (res?.validationErrors && res.validationErrors.length > 0) {
              this.spinner.hide();
              const validationErrors = res.validationErrors.join(' ');

              this.toastr.error(validationErrors);
            }
            else if (res?.message != "") {
              this.spinner.hide();
              this.toastr.warning(res.message)
            } else {
              this.spinner.hide();
              this.toastr.warning("Error generating Hermes dispatch label");
            }
            // this.spinner.hide();
          }

        },
        error: error => {
          if (error = 'undefined') {

            console.log('GetReprintHermesDispatchLabel 1 -> undefined Unknown error');
            this.router.navigate(["/"]);

          }
          let obj = {
            errorMessage: error?.message || 'Unknown error',
            url: error?.url || 'Unknown URL GetReprintHermesDispatchLabel',
            stack: error?.stack || 'No stack trace available',
          };
          this.adminservice.getfrontloginfo(obj).subscribe({
            next: res => {
              console.log(res);
            }
          });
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
  GetRoyalMailDispatchLabel(value: string, event?: Event) {
    try {
      this.spinner.show();
      if (event) {
        event.preventDefault(); // Prevent the default behavior of the anchor tag
      }

      const data = {
        invoiceCode: this.getinvoicecode,
        totalItems: this.getInvoicedetail.invoiceDetail.totalItems,
        totalWeight: this.totalWeight,
        suggestedServieCode: this.getInvoicedetail.metrixDTO.mCode,
        selectedService: DispatchlabelEnum[value as keyof typeof DispatchlabelEnum],
        hostName: localStorage.getItem('hostname'),
        containerCode: this.getcontainerCode,
        isExist: this.getInvoicedetail.metrixDTO.isExist,
      }

      //this.spinner.show();
      this.dispatchService.GetRoyalMailDispatchLabel(data).subscribe({
        //this.dispatchService.GetInvoiceDetail(data).subscribe({
        next: res => {

          if (res?.success == 1) {


            this.fileValue = res.data.fileValue;
            this.printerName = res.data.printerName;
            this.fileName = res.data.fileName
            this.isSavePrintFile = res.data.isSavePrintFile
            this.delimiter = res.data.delimiter

            this.Printinvoices()
            const invoiceItem = Array.isArray(this.getInvoiceItem) ? this.getInvoiceItem.find((item: any) => item.invoiceCode === this.getinvoicecode) : null;

            //const invoiceItem = this.getInvoiceItem.find((item: any) => item.invoiceCode === this.getinvoicecode);
            if (invoiceItem) {
              invoiceItem.status = 1;
              invoiceItem.invoiceStatus = 'Dispatched';
              this.updateSortedInvoiceItems();
            }
            const allDispatched = Array.isArray(this.getInvoiceItem) && this.getInvoiceItem.every((item: any) => item.invoiceStatus === 'Dispatched');

            //const allDispatched = Array.isArray(this.getInvoiceItem) ? this.getInvoiceItem.find((item: any) => item.invoiceStatus === 'Dispatched'):null;
            if (allDispatched) {
              this.Reset();
            }
            else {

              this.Resetafterinvoicescan()
              this.nextCarouselItem(1);
            }

            this.errorInvoice = Array.isArray(this.getInvoiceItem) ? this.getInvoiceItem.filter((item: any) => item.status === 2).length : 0;
            this.remainingInvoices = Array.isArray(this.getInvoiceItem) ? this.getInvoiceItem.filter((item: any) => (item.status === 0 || item.status == null)).length : 0;

            this.spinner.hide();
            this.toastr.success(res.message)
            this.GetUserProductivity();
            //this.spinner.hide();

          }
          else {
            //this.spinner.show();
            if (res?.validationErrors && res.validationErrors.length > 0) {
              this.spinner.hide();
              const validationErrors = res.validationErrors.join(' ');
              this.toastr.error(validationErrors);
            }
            else if (res?.message != "") {
              this.spinner.hide();
              this.toastr.warning(res.message)
            } else {
              this.spinner.hide();
              this.toastr.warning("Error generating Royal Mail dispatch label");
            }
            // this.spinner.hide();
          }

        },
        error: error => {
          if (error = 'undefined') {

            console.log('GetRoyalMailDispatchLabel 1 -> undefined Unknown error');
            this.router.navigate(["/"]);

          }
          let obj = {
            errorMessage: error?.message || 'Unknown error',
            url: error?.url || 'Unknown URL GetRoyalMailDispatchLabel',
            stack: error?.stack || 'No stack trace available',
          };
          this.adminservice.getfrontloginfo(obj).subscribe({
            next: res => {
              console.log(res);
            }
          });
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
  GetUserProductivity() {
    try {
      {



        this.dispatchService.getUserProductivity().subscribe({
          next: res => {



            if (res?.success == 1) {
              console.log('GetUserProductivity', res.data.graphImageURL);
              this.getUserProductivity = res.data;
              this.gethourlyproductivity = res.data.hourlyProductivities;
              this.updateChartData(this.getUserProductivity);
              this.graphImageURL = res.data.graphImageURL;
              this.spinner.hide();
            }
            else {
              this.spinner.hide();
              this.toastr.warning(res.message);
              return;
            }
          },
          error: error => {
            console.log(error);
            if (error = 'undefined') {
              console.log('GetUserProductivity 1 -> undefined Unknown error');
              this.router.navigate(["/"]);
            }
            let obj = {
              errorMessage: error?.message || 'Unknown error',
              url: error?.url || 'Unknown URL GetUserProductivity 1',
              stack: error?.stack || 'No stack trace available',
            };
            this.adminservice.getfrontloginfo(obj).subscribe({
              next: res => {
                console.log(res);
              }
            });
            if (error.status == 400) {
              console.log(error.statusText);
            } else {
              console.log('Error');
            }
            setTimeout(() => {
              this.spinner.hide();
            }, 5000);
          }
        }
        );
      }
    }
    catch (error) {

      this.spinner.hide();
    }
  }
  updateChartData(data: any) {
    const rawData: ChartData = {
      invoiceType: data.invoiceType,
      totalDispatch: data.totalDispatch,
      hourlyDispatch: data.hourlyDispatch,
      hourLabels: data.hourLabels,
      avgDispatches: data.avgDispatches,
      maxDispatches: data.maxDispatches,
      userDispatches: data.userDispatches
    };
    const username = localStorage.getItem('username');

    this.lineChartData = [
      {
        data: rawData.userDispatches.map(d => d.dispatchCount),
        label: `User Dispatches: ${username}`,
        borderColor: 'blue',
        backgroundColor: 'rgba(0, 0, 255, 0.1)',
        pointBackgroundColor: 'blue',
      },
      {
        data: rawData.avgDispatches.map(d => d.dispatchCount),
        label: 'Avg Dispatches',
        borderColor: 'red',
        backgroundColor: 'rgba(255, 0, 0, 0.1)',
        pointBackgroundColor: 'red',
      },
      {
        data: rawData.maxDispatches.map(d => d.dispatchCount),
        label: 'Max Dispatches',
        borderColor: 'green',
        backgroundColor: 'rgba(0, 255, 0, 0.1)',
        pointBackgroundColor: 'green',
      }
    ];

    this.lineChartLabels = rawData.hourLabels.map(h => h.hourLabel.toString());
  }


  //Any invoice if have any issue and we move to the next invoice by clicking on the arrow button, that invoice should move to the last in order. Currently, after using the arrow button and moving to the next invoice, the skipped invoice comes again after the current invoice is dispatched.

  // Declare a property
  // sortedInvoiceItems: any[] = [];

  updateSortedInvoiceItems() {
    this.getInvoiceItemscan = this.getInvoiceItemscan
      ?.slice()
      .sort((a: any, b: any) => {
        const statusA = a.status ?? 0;
        const statusB = b.status ?? 0;
        return statusA - statusB; // ascending: 0 → 1 → 2
      }) || [];
  }

  updateSortedInvoiceItemsScanned() {





    console.log('updateSortedInvoiceItemsScanned()--getInvoiceItemdetail', this.getInvoiceItemdetail);
    this.totalStatusCount = this.getInvoiceItemdetail?.reduce(
      (sum: number, item: any) => sum + (item.qty ?? 0),
      0
    );
    if (this.scanitemcountL1 > 0) {
      this.status1Count =
        (this.getInvoiceItemdetail?.reduce(
          (sum: number, item: any) => sum + (item.scanqty ?? 0),
          0
        ) ?? 0) + (this.scanitemcountL1 - 1);
    }
    else {

      this.status1Count =
        (this.getInvoiceItemdetail?.reduce(
          (sum: number, item: any) => sum + (item.scanqty ?? 0),
          0
        ) ?? 0);
    }



    this.getInvoiceItemdetail = this.getInvoiceItemdetail
      ?.slice()
      .sort((a: any, b: any) => {
        const dispalyOrderA = a.dispalyOrder ?? 0;
        const dispalyOrderB = b.dispalyOrder ?? 0;
        return dispalyOrderB - dispalyOrderA; // descending: high → low
      }) || [];

  }



  trackByInvoice(index: number, item: any) {
    return item.invoiceCode; // or a unique ID
  }


  Getitemcode() {
    console.log('Getitemcode()');
    //getInvoiceItemscan
    /*if (!this.getitemCode) {
      this.toastr.warning('Please enter or scan an item code');
      return;
    }*/

    console.log('Getitemcode()--getitemCode', this.getInvoiceItemscan);

    if (this.getInvoiceItemscan.length > 1 && this.getitemCode == "") {
      this.getInvoiceItemscan = []
      console.log('Getitemcode()--itemCodeis empty');

      setTimeout(() => {
        console.log('Focus on scanItemCode 0');
        document.getElementById('itemCode')?.focus();
      }, 0);

    }
    else {

      this.getInvoicecontainerItem.forEach((containerItem: any) => {
        const matchedInvoice = this.getInvoiceItem.find(
          (invoice: any) => invoice.invoiceCode === containerItem.invoiceCode
        );
        if (matchedInvoice) {
          // Example: update status and any other fields you want to sync
          containerItem.invoiceStatus = matchedInvoice.invoiceStatus;

          // Add more fields as needed
        }
      });




      // console.log('Getitemcode()--getInvoicecontainerItem');
      // console.log(this.getInvoicecontainerItem);
      // console.log('Getitemcode()--getInvoiceItem');
      // console.log(this.getInvoiceItem);

      const matchedInvoiceCodes = this.getInvoicecontainerItem
        .filter((item: any) => (item.itemCode === this.getitemCode || item.eanCode === this.getitemCode)
          && (item.invoiceStatus != 'Dispatched'))
        .map((item: any) => item.invoiceCode);

      // console.log('Getitemcode()--matchedInvoiceCodes' + matchedInvoiceCodes);

      const distinctInvoiceCodes = [...new Set(matchedInvoiceCodes)];

      this.getInvoiceItemscan = this.getInvoiceItem.filter((item: any) =>
        distinctInvoiceCodes.includes(item.invoiceCode)
      );
      this.activeIndex = 0;
      if (this.getitemCode == "") {
        this.toastr.warning('Item code cannot be empty. Please enter or scan an item code');
      }
      if (this.getInvoiceItemscan.length === 0) {
        this.toastr.warning('No matching invoices found for the entered item code');
      }
      //this.getitemCode = ""
      this.updateSortedInvoiceItems();
      this.updateSortedInvoiceItemsScanned();
      this.setFocus();
      this.GetInvoiceDetail()

    }


  }

  /*GetReturnLabel() 
    {
    try {
  
      const data: any = {
  
  
        invoiceCode: this.getinvoicecode,
        userName: "hari",
        userID: 4489//localStorage.getItem('empid')
  
  
      }
  
      this.spinner.show();
      console.log('a1')
      this.dispatchService.GetReturnLabel(data).subscribe({
        next: (res) => {
  
          if (res?.success == 1) {
            this.toastr.success('Return label generated successfully');
     
            this.fileValue = res.data.fileValue;
            this.printerName = res.data.printerName;
            this.fileName = res.data.fileName
            this.isSavePrintFile = res.data.isSavePrintFile
            this.delimiter = res.data.delimiter
  
            this.Printinvoices()
  
            // this.toastr.success(resp.message)
            this.spinner.hide();
  
          }
          else {
            this.spinner.show();
            this.toastr.warning(res.message);
            this.spinner.hide();
          }
  
        },
        error: error => {
          let obj = {
            RequestIP: "",
            ErrorMessage: error.message,
            url: error.url,
            Stack: error?.stack,
          };
          //this.adminservice.getfrontloginfo(obj).subscribe((res) => {
          // console.log(res);
          //});
          if (error.status == 400) {
            console.log(error.statusText);
          } else {
            console.log('Error');
          }
        }
      }
      );
  
    }
    catch (error) {
      this.spinner.hide();
    }
   
      }*/

  Printinvoices() {
    //this.downloadBase64AsPDF();

    this.print_return_sticker = "PrintApp:" + this.delimiter + this.fileValue + this.delimiter + this.printerName
      + this.delimiter + this.isSavePrintFile
      + this.delimiter + this.fileName;
    //this.toastr.warning('Item not found');
    /*
        const link = document.getElementById('printapp') as HTMLAnchorElement;
        link.href = this.print_return_sticker //'data:application/octet-stream;base64,' + this.fileValue;
        //link.download = this.fileName;
        console.log(this.print_return_sticker)
        console.log(link.href)
        link.click();
        */
    var printData = {
      PdfFilePath: this.fileValue,
      PrinterName: this.printerName,

    }
    this.dispatchService.PrintData(printData).subscribe(response => {
      console.log('Response:', response);
    });
    //this.insertcontainerlog(this.getcontainerCode ,this.getinvoicecode,ShippingJourneyStep.PrintDispatchNote,ShippingJourneyStep.PrintDispatchNote,"PrintDispatchNote",this.invoicetype)

  }
  Printinvoicesdispatchlabel() {
    //this.downloadBase64AsPDF();

    this.print_return_sticker = "PrintApp:" + this.delimiter + this.fileValue + this.delimiter + this.printerName
      + this.delimiter + this.isSavePrintFile
      + this.delimiter + this.fileName;
    //this.toastr.warning('Item not found');
    /*
        const link1 = document.getElementById('printapp1') as HTMLAnchorElement;
        link1.href = this.print_return_sticker //'data:application/octet-stream;base64,' + this.fileValue;
        //link.download = this.fileName;
        console.log(this.print_return_sticker)
        console.log(link1.href)
        link1.click();*/
    //const url = this.print_return_sticker;
    //window.open(url, '_blank');

  }

  downloadBase64AsPDF() {
    try {
      // Remove data URL prefix if present
      const base64Data = this.fileValue.split(',')[1] || this.fileValue;

      // Ensure the base64 string is correctly padded
      const paddedBase64Data = base64Data.padEnd(base64Data.length + (4 - (base64Data.length % 4)) % 4, '=');

      const byteCharacters = atob(paddedBase64Data);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: 'application/pdf' });

      const link = document.createElement('a');
      link.href = window.URL.createObjectURL(blob);
      link.download = this.fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      let filepathtracker = link.href;
      console.log(filepathtracker);

      console.log(this.print_return_sticker);
      console.log(link.href);
    } catch (error) {
      console.error('Error decoding base64 string:', error);
      this.toastr.error('Error decoding base64 string');
    }
  }


  updateAuthToken(authTokennew: string | null) {
    try {
      let authTokenold = localStorage.getItem('authToken');
      if (authTokennew != null && authTokenold !== authTokennew) {
        localStorage.setItem("authToken", authTokennew!);
        console.log('Auth token updated successfully');
      }
      else {
        console.error('Failed to update auth token:');
      }

    } catch (error) {
      console.error('Failed to update auth token:', error);
      //this.toastr.error('Failed to update auth token');
    }
  }





  /*closeModal() {
    this.scanitemcountL1=0;
    const modal = document.getElementById('myModal1')!;
    modal.classList.remove('show');
    modal.style.display = 'none';
    
  }*/

  /*public lineChartOptions: ChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        labels: { color: 'gray' }
      }
    },
    scales: {
      x: { ticks: { color: 'gray' } },
      y: { ticks: { color: 'gray' } }
    }
  };
  
  public lineChartType: ChartType = 'line';
  
  public lineChartData: ChartDataset[] = [
    { data: [10, 50, 70, 60, 90, 50, 40, 100, 200], label: 'Series 1', borderColor: 'blue', backgroundColor: 'rgba(0, 0, 255, 0.1)' },
    { data: [20, 60, 100, 120, 90, 80, 110, 130, 160], label: 'Series 2', borderColor: 'green', backgroundColor: 'rgba(0, 255, 0, 0.1)' },
    { data: [50, 50, 50, 70, 100, 110, 100, 90, 80], label: 'Series 3', borderColor: 'red', backgroundColor: 'rgba(255, 0, 0, 0.1)' }
  ];
 
  public lineChartLabels: string[] = ['0', '2', '4', '6', '8', '10', '12', '14', '16'];
 
*/

}
