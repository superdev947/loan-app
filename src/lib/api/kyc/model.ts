export interface OcrModel {
  front: string;
  back: string;
  userId: string;
}

export interface CaptchaModel {
  userId: string;
  captchaCode: string;
}

export interface OtpModel {
  userId: string;
  otpCode: string;
}

export interface PanModel {
  userId: string;
  panCode: string;
}

export interface KycInfoModel {
  careof: string;
  district: string;
  dob: string;
  gender: string;
  house: string;
  landmark: string;
  locality: string;
  name: string;
  photo: string;
  pincode: string;
  postOffice: string;
  state: string;
  street: string;
  subDistrict: string;
}
