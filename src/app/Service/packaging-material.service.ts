import { Injectable } from '@angular/core';
import { AdminService } from './admin.service';
import { ApiurlsService } from '../Constants/apiurls.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class PackagingMaterialService {

  constructor(private http: HttpClient, private api_urls: ApiurlsService,private adminServ: AdminService) { }

  GetBrandPackaging(searchBox:any) {
    return this.adminServ.get(this.api_urls.GetBrandPackaging+"?SearchBox="+searchBox);
  }
  InsertBrandPackaging(obj: any) {
    return this.adminServ.post(this.api_urls.InsertBrandPackaging, obj);
  }

  DeleteBrandPackaging( brandpackdeltid:any) {
    return this.adminServ.delete(this.api_urls.DeleteBrandPackaging + brandpackdeltid);
  }
 
  /*deltLotType(lottsno:any, deltid:any){
    return this.adminServ.delete(this.api_urls.deletelottypedata + "/" + lottsno + "/" + deltid);
  }*/
    
    updateBrandPackaging(obj: any) {
      return this.adminServ.put(this.api_urls.updateBrandPackaging, obj);
      }
    GetOuterBoxSuggestion(searchBox:any) {
      return this.adminServ.get(this.api_urls.GetOuterBoxSuggestion+"?SearchBox="+searchBox);
    }

    InsertOuterBoxSuggestion(obj: any) {
      return this.adminServ.post(this.api_urls.InsertOuterBoxSuggestion, obj);
    }

    
    DeleteOuterBoxSuggestion( outerboxdeltid:any) {
      return this.adminServ.delete(this.api_urls.DeleteOuterBoxSuggestion + outerboxdeltid);
    }

    updateOuterBoxSuggestion(obj: any) {
      return this.adminServ.put(this.api_urls.updateOuterBoxSuggestion, obj);
      }

      Getproductcategory(){
        return this.adminServ.get(this.api_urls.Getproductcategory);
      }
}
