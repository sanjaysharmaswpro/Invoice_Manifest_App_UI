import { Injectable } from '@angular/core';
import { AdminService } from './admin.service';
import { ApiurlsService } from '../Constants/apiurls.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class ProductivityService {

  constructor(private http: HttpClient, private api_urls: ApiurlsService,private adminServ: AdminService) {}

  
  GetProductivity() {
   
    return this.adminServ.get(this.api_urls.GetProductivity);
  }

  InsertUpdateProductivity(obj: any) {
    return this.adminServ.post(this.api_urls.InsertUpdateProductivity, obj);
  }
}
