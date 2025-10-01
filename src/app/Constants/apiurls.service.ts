import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiurlsService {

  // constructor() { }
  private API_URL = environment.API_URL;
  private API_Sufix = environment.API_URL+ `/api/v1`;
  private Printer_URL = environment.Printer_URL;

  //HomePage module

  Getmetainfo = `${this.API_URL}/info`;
  
  //Login Module
  accountlogin = `${this.API_Sufix}/Login/authenticate`;
  accountlogout = `${this.API_Sufix}/Login/logout`;
   
  
  //Dispatch module
   GetContainerInvoices = `${this.API_Sufix}/Dispatch/getContainerInvoices`;
   GetInvoiceDetail = `${this.API_Sufix}/Dispatch/getInvoiceDetail`;
   GetInvoiceItem = `${this.API_Sufix}/Dispatch/getInvoiceItem`;
   GetAmazonDispatchLabel = `${this.API_Sufix}/Dispatch/getAmazonDispatchLabel`;
   GetHermesDispatchLabel = `${this.API_Sufix}/Dispatch/getHermesDispatchLabel`;
   GetRoyalMailDispatchLabel = `${this.API_Sufix}/Dispatch/getRoyalMailDispatchLabel`;
   GetDispatchNote = `${this.API_Sufix}/Dispatch/getDispatchNote`;
   GetReturnLabel = `${this.API_Sufix}/Dispatch/getReturnLabel`;
   checkInvoiceItemStatus = `${this.API_Sufix}/Dispatch/checkInvoiceItemStatus`;
   markInvoiceItemToSQ = `${this.API_Sufix}/Dispatch/markInvoiceItemToSQ`;
   getUserProductivity = `${this.API_Sufix}/Dispatch/getUserProductivity`;

   //Log
   insertinvoicelog = `${this.API_Sufix}/Log/insert`;

// front error logs
	frontenderrorlogs = `${this.API_Sufix}/Log/insertError`;
    //PackerShift
    PackerShift = `${this.API_Sufix}/PackerShift/InsertShift`;
    GetPackerShift = `${this.API_Sufix}/PackerShift/getpackershift`;

  //PackagingMaterial
  GetBrandPackaging = `${this.API_Sufix}/PackagingMaterial/getBrandPackaging`;
  InsertBrandPackaging = `${this.API_Sufix}/PackagingMaterial/InsertBrandPackaging`;
  DeleteBrandPackaging = `${this.API_Sufix}/PackagingMaterial/DeleteBrandPackaging?id=`;
  updateBrandPackaging = `${this.API_Sufix}/PackagingMaterial/UpdateBrandPackaging`;
  GetOuterBoxSuggestion = `${this.API_Sufix}/PackagingMaterial/getOuterBoxSuggestion`;
  InsertOuterBoxSuggestion = `${this.API_Sufix}/PackagingMaterial/InsertOuterBoxSuggestion`;
  DeleteOuterBoxSuggestion = `${this.API_Sufix}/PackagingMaterial/DeleteOuterBoxSuggestion?id=`;
  updateOuterBoxSuggestion = `${this.API_Sufix}/PackagingMaterial/UpdateOuterBoxSuggestion`;
  Getproductcategory =  `${this.API_Sufix}/PackagingMaterial/getproductcategory`;
  //Productivity
  GetProductivity = `${this.API_Sufix}/Productivity/getProductivity`;
  InsertUpdateProductivity = `${this.API_Sufix}/Productivity/insertUpdateProductivity`;

  //Printer Module
  PrintFileFromPath = `${this.Printer_URL}print/print-file-from-path`;
  Getsystemname = `${this.Printer_URL}clientinfo/get-systemname`;

 


}
