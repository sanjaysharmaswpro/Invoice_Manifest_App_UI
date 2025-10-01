import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Observable, throwError, map, catchError } from "rxjs";
//import { retry, catchError } from "rxjs/operators";
//import { map } from "rxjs/operators";
import { ToastrService } from 'ngx-toastr';
import { Router } from "@angular/router";
import { ApiurlsService } from '../Constants/apiurls.service';

@Injectable({
  providedIn: 'root'
})
export class AdminService {

  constructor(private http: HttpClient,
    private toast: ToastrService,
    private api_urls: ApiurlsService) { }

  // Get Method
  getwithouttoken(url: any): Observable<any> {

    const httpOptions = {
      headers: new HttpHeaders({

      }),
    };

    return this.http.get(url, httpOptions).pipe(
      map((res: any) => {
        return res;
      }),

      catchError(this.handleErr)
    );
  }


  handleErr(error: any) {
    let errorMessage: any;
    if (error.status == 401) {
      //this.toast.error(error.error.Message);
      window.location.href = "/";
    } else {
      if (error.error instanceof ErrorEvent) {
        // client-side error
        // errorMessage = `Error: ${error.error.message}`;
        errorMessage = error;
      } else {
        // server-side error
        if (error.status == 0) {
          // window.location.href = "/";
        } else {
          errorMessage = error;
        }
      }
    }
    return throwError(errorMessage);
  }
  //get without token
  get(url: any): Observable<any> {
    let token: any = localStorage.getItem("authToken");
    let userid: any = localStorage.getItem("userid");
    let username: any = localStorage.getItem("username");
    let companyname: any = localStorage.getItem("channeltype");
    let hostName: any = localStorage.getItem("hostname");
    const httpOptions = {
      headers: new HttpHeaders({
        X_UserID: userid,
        X_ChannelName: companyname,
        X_UserName: username,
        X_HostName: hostName,
        Authorization: "Bearer " + token,
      }),
    };
    return this.http.get(url, httpOptions).pipe(
      map((res: any) => {
        return res;
      }),
      catchError(this.handleErr)
    );
  }

  post(url: any, data: any): Observable<any> {
    let token: any = localStorage.getItem("authToken");
    let userid: any = localStorage.getItem("userid");
    let username: any = localStorage.getItem("username");
    let companyname: any = localStorage.getItem("channeltype");
    let hostName: any = localStorage.getItem("hostname");
    const httpOptions = {
      headers: new HttpHeaders({
        X_UserID: userid,
        X_ChannelName: companyname,
        X_UserName: username,
        X_HostName: hostName,
        Authorization: "Bearer " + token,
      }),
    };
    return this.http.post(url, data, httpOptions).pipe(
      map((res: any) => {
        return res;
      }),
      catchError(this.handleErr)
    );
  }

  put(url: any, data: any): Observable<any> {
    let token: any = localStorage.getItem("authToken");
    let userid: any = localStorage.getItem("userid");
    let username: any = localStorage.getItem("username");
    let companyname: any = localStorage.getItem("channeltype");
    let hostName: any = localStorage.getItem("hostname");
    const httpOptions = {
      headers: new HttpHeaders({
        X_UserID: userid,
        X_ChannelName: companyname,
        X_UserName: username,
        X_HostName: hostName,
        Authorization: "Bearer " + token,
      }),
    };
    return this.http.patch(url, data, httpOptions).pipe(
      map((res: any) => {
        return res;
      }),
      catchError(this.handleErr)
    );
  }

  delete(url: any): Observable<any> {
    let token: any = localStorage.getItem("authToken");
    let userid: any = localStorage.getItem("userid");
    let username: any = localStorage.getItem("username");
    let companyname: any = localStorage.getItem("channeltype");
    let hostName: any = localStorage.getItem("hostname");
    const httpOptions = {
      headers: new HttpHeaders({
        X_UserID: userid,
        X_ChannelName: companyname,
        X_UserName: username,
        X_HostName: hostName,
        Authorization: "Bearer " + token,
      }),
    };
    return this.http.delete(url, httpOptions).pipe(
      map((res: any) => {
        return res;
      }),
      catchError(this.handleErr)
    );
  }

  postwithouttoken(url: any, data: any): Observable<any> {
    // console.log("postwithouttoken", url, data);

    let username: any = data.UserName;
    let companyname: any = data.ChannelType;
    let hostName: any = data.hostName;

    const httpOptions = {
      headers: new HttpHeaders({
        X_ChannelName: companyname,
        X_UserName: username,
        X_HostName: hostName,
      }),
    };

    return this.http.post(url, data, httpOptions).pipe(
      map((res: any) => {
        return res;
      }),
      catchError(this.handleErr)
    );
  }
  putwithouttoken(url: any, data: any): Observable<any> {

    return this.http.put(url, data).pipe(
      map((res: any) => {
        return res;
      }),
      catchError(this.handleErr)
    );
  }

  /*postwithouttoken(url: any, data: any): Observable<any> {
    try {
      return this.http.post(url, data).pipe(
        map((res: any) => {
          return res;
        }),
        catchError(this.handleErr1)
      );
    } catch (error) {
      console.error('Synchronous error occurred:', error);
      return throwError(() => new Error('Something bad happened; please try again later.'));
    }
  }

  private handleErr1(error: any): Observable<never> {
    console.error('An error occurred:', error);
    return throwError(() => new Error('Something bad happened; please try again later.'));
  }
  */
  deletewithouttoken(url: any): Observable<any> {

    return this.http.delete(url).pipe(
      map((res: any) => {
        return res;
      }),
      catchError(this.handleErr)

    );
  }
  /* getfrontloginfo(obj: any) {
     return this.postwithouttoken(this.api_urls.frontenderrorlogs, obj);
   }
   // Login
   userLogin(obj: any) {
     return this.postwithouttoken(this.api_urls.accountlogin, obj);
   }
     GetLiveCallerCount(data: any) {
       return this.postwithouttoken(this.api_urls.Getmetainfo, data);
     }*/

  //GET Method 
  Getmetainfo() {
    console.log(this.api_urls.Getmetainfo);
    return this.get(this.api_urls.Getmetainfo);
  }

  userLogin(obj: any) {
    return this.postwithouttoken(this.api_urls.accountlogin, obj);
  }
  accountlogout(obj: any) {
    return this.post(this.api_urls.accountlogout, obj);
  }

  getfrontloginfo(obj: any) {
    return this.post(this.api_urls.frontenderrorlogs, obj);
  }
  Getsystemname() {
    return this.getwithouttoken(this.api_urls.Getsystemname);
    /*return this.http.get(this.api_urls.Getsystemname, {
      headers: { 'Content-Type': 'application/json' }
    });*/
  }
}
