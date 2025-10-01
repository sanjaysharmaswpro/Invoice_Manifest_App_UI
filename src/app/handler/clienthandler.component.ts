
import { ErrorHandler, Injectable, Injector, NgZone } from "@angular/core";
import { Router } from "@angular/router";
import { CaptureerrorService } from "../Service/captureerror.service";

@Injectable()
export class ClienthandlerComponent implements ErrorHandler {
  constructor(private injector: Injector) {}


  handleError(error: any) {
    const captureclientlog = this.injector.get(CaptureerrorService);
    captureclientlog.log(error);
    console.log(error);
    // throw error;
  }
}
/*************  ✨ Codeium Command ⭐  *************/
/******  f96814bf-17a5-4501-9932-d5d224b3b052  *******//**

 * Handles errors by logging them using the CaptureerrorService.
 *

 * @param error - The error object that needs to be handled.
 */

