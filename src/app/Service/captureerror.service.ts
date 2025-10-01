import { Injectable } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { AdminService } from "./admin.service";

@Injectable({
  providedIn: "root",
})
export class CaptureerrorService {
  constructor(private adm: AdminService, private router: Router) {}
  log(err: any) {
    let obj = {
        //RequestIP: "",
        errorMessage: err.message,
        url: err.url,
        stack: err?.stack,
      
    };
    console.log(obj);
    this.getloginfoList(obj);
    // this.adm.getloginfo(obj);
  }
  // Get event list
  getloginfoList(obj: any) {
    this.adm.getfrontloginfo(obj).subscribe((res) => {
      console.log(res, "api call after error hit");
    });
  }
}
