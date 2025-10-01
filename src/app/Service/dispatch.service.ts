import { Injectable } from '@angular/core';
import { AdminService } from './admin.service';
import { ApiurlsService } from '../Constants/apiurls.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';

///import { Observable, throwError } from 'rxjs';
//import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class DispatchService {

  constructor(private http: HttpClient, private api_urls: ApiurlsService,private adminServ: AdminService) { }

 
  GetInvoiceItem(invoicecode:any) {
    return this.adminServ.post(this.api_urls.GetInvoiceItem, invoicecode);
      //return this.adminServ.get(this.api_urls.GetInvoiceItem+"?invoicecode="+invoicecode);
    }
    
    GetContainerInvoices(obj: any) {
      return this.adminServ.post(this.api_urls.GetContainerInvoices, obj);
    }
    

    GetInvoiceDetail(obj: any) {
      return this.adminServ.post(this.api_urls.GetInvoiceDetail, obj);
    }

     GetReturnLabel2(obj: any) {
    return this.adminServ.post(this.api_urls.GetReturnLabel, obj);
 `` } 
    GetHermesDispatchLabel(obj: any) {
      return this.adminServ.post(this.api_urls.GetHermesDispatchLabel, obj);
    `` } 

    GetRoyalMailDispatchLabel(obj: any) {
      return this.adminServ.post(this.api_urls.GetRoyalMailDispatchLabel, obj);
    `` } 

    GetDispatchNote(obj: any) {
      return this.adminServ.post(this.api_urls.GetDispatchNote, obj);
    `` } 
    checkInvoiceItemStatus(obj: any) {
      return this.adminServ.post(this.api_urls.checkInvoiceItemStatus, obj);
     }
      markInvoiceItemToSQ(obj: any) {
        return this.adminServ.post(this.api_urls.markInvoiceItemToSQ, obj
        );
      }
      getUserProductivity() {
        return this.adminServ.get(this.api_urls.getUserProductivity);
      }



insertinvoicelog(obj: any) {  
  return this.adminServ.post(this.api_urls.insertinvoicelog, obj);
}

PrintData(data: any) {
  return this.http.post(this.api_urls.PrintFileFromPath, data, {
    headers: { 'Content-Type': 'application/json' }
  });
}


/*GetReturnLabel(data: any): Observable<any> {
  return this.http.post(this.api_urls.GetReturnLabel, data).pipe(
    catchError(this.handleError)
  );
}

private handleError(error: any): Observable<never> {
  console.error('An error occurred:', error);
  return throwError(() => new Error('Something bad happened; please try again later.'));
}*/
}
