import { Injectable } from '@angular/core';
import { AdminService } from './admin.service';
import { ApiurlsService } from '../Constants/apiurls.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class PackershiftService {

  constructor(private http: HttpClient, private api_urls: ApiurlsService,private adminServ: AdminService) {}

  
  GetPackerShift(userid:any) {
   // return this.adminServ.getWithOutToken(this.api_urls.GetPackerShift+"?userID="+userid);
 
    return this.adminServ.post(this.api_urls.GetPackerShift,userid);
  }

  PackerShift(obj: any) {
    return this.adminServ.post(this.api_urls.PackerShift, obj);
  }
}
