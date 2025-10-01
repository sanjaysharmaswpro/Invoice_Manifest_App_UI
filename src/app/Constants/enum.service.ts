export enum ShippingJourneyStep {
  CheckContainerCheckbox = 0,
  ScanContainer = 1,
  PressGoButton = 2,
  ScanInvoiceItem = 3,
  ReturnLabelRequest = 4,//hari
  ReturnLabelResponse = 5,//hari
  PrintDispatchNote = 6,
  WeightPut = 7,//rtel harmis
  ServiceSelection = 8,//ll1 
  DispatchLabelRequest = 9,//hari
  DispatchLabelResponse = 10,//hari
  DispatchInvoice = 11,//d
  SaveDispatchInvoiceToWMS = 12,//hari
  TransferToWMS = 13,//hari
  SystemResponse = 14,//hari
  GetDimensionForBox = 15,//noy
  ResetClick = 16,
  NotAllItemScan = 17,
  DispatchWithoutBarcode = 18,//pending 
  FormClosed = 19,
  WindowClosed = 20,
  Logout = 21,
  MissingItemWeight = 22
}

export enum ShippingJourneyExecutor {
  BySystem = 0,
  ByUser = 1,
  ByThirdParty = 3
}

export enum ShippingInvoiceType {
  GTP = 1,//contain 
  FLOOR = 2//invoice
}

export enum ShippingJourneyStatus {
  None = 0,
  Success = 1,
  Failed = 2
}
export enum DispatchlabelEnum {
  P2P=1,
  RM=2,
  LL1=3,
  HermesLL=4,
  HermesSTD=5
}