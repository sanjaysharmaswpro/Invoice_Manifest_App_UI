import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MessagesService {

// Regular Expressions
varnumbersmatch       = /^-?[0-9]*[1-9][0-9]*$/;
varemailformat        = /^[a-zA-Z0-9._]+@[a-zA-Z0-9._]+\.[a-zA-Z]{2,4}$/;
varphoneNumber        = /^[0-9]{10}$/;
varpincode            = /^[0-9]{6}$/;
varinternationnumber  = /^\+(?:[0-9] ?){6,14}[0-9]$/;
vardecimal            = /^\d{1,5}(\.\d{1,2})?$/;///^(?:\d{0,3}\.\d{1,2})$|^\d{0,3}$/;
vardecimalproductivity = /^\d{1,3}(\.\d{1,2})?$/;
passwordvalidation    = /((?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,50})$/;
passwordvalidationnew =  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,10}$/;
varToFixWeight=Number(3);
varToFixAmount=Number(2);
varQtydecimal = /^\d{0,9}$|^\d{9}$/;


//Login Messages
loginsuccess = "Login Success";
selectchannel = "Please select Channel";
username = "Please enter Username";
password = "Please enter Password";
tempusername = "Please enter Packer Name ";
hostname = "Please enter Host Name";
redirectlogin = "Please Login First";
//Invoice Messages
IM_containerCode = "please enter Container Code";
IM_itemCode = "please enter Item Code";
IM_Containerandinvoicecode = "please enter Container Code Or Invoice Code";
IM_valid_qty="Please enter valid Quantity";
IM_totalWeightcheck="Weight cannot be greater than total weight";
IM_valid_decimal="Please enter valid weight";
//Packaging Messages
PM_valid_decimalLength="Please enter valid length";
PM_valid_decimalWidth="Please enter valid width";
PM_valid_decimalHeight="Please enter valid height";
PM_valid_BrandName= "Please enter Brand Name";
PM_valid_Packaging_Name ="Please enter Packaging Name";
PM_valid_ProductCategory= "Please select Product Category";
PM_valid_Length= "Please enter Length";
PM_valid_Width= "Please enter Width";
PM_valid_Height= "Please enter Height";
PM_valid_Barcode= "Please enter Barcode";
PM_valid_OuterboxName= "Please enter Outerbox Name";



}
