import { Injectable } from "@angular/core";
import {ActivatedRouteSnapshot,CanActivateFn, Router, RouterStateSnapshot} from "@angular/router";
import { ToastrService } from "ngx-toastr";
import { MessagesService } from "../Constants/messages.service";

@Injectable({
  providedIn: "root",
})
export class AuthGuard {
  constructor(private router: Router, private toastr : ToastrService,private msg : MessagesService) {}
  canActivate : CanActivateFn = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
    if (
      localStorage.getItem("authToken") == undefined ||
      localStorage.getItem("authToken") == null ||
      localStorage.getItem("authToken") == "" ||
      localStorage.getItem("authToken") == "0"
    ) {
      this.router.navigate(["/"]);
      this.toastr.error(this.msg.redirectlogin)
      return false;
    } else {
      return true;
    }
  }
}
