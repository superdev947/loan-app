import { Reference } from 'types';

export interface SigninModel {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface UserRegisterOrUpdateModel {
  password: string;
  email: string;
  lastname: string;
  firstname: string;
}

export interface UserModel {
  id: number;
  _id: string;
  email: string;
  username: string;
  firstname: string;
  lastname: string;
  mobilenumber: string;
  careof: string;
  district: string;
  dob: string;
  gender: string;
  house: string;
  landmark: string;
  locality: string;
  name: string;
  photo: string;
  selfiePhoto: string;
  pincode: string;
  postOffice: string;
  state: string;
  status: string;
  street: string;
  subDistrict: string;
  ifscCode: string;
  accountNumber: string;
  accountHolderName: string;
  totalPaid: number;
  totalDue: number;
  idVerified: boolean;
  references: Reference[];
}

export interface Token {
  accessToken?: string;
  // refreshToken: string;
}

export interface UserVerifyOtpModel {
  otpCode: string;
  mobilenumber: string;
  userId: string;
}

export interface UserVerifyOtpFModel {
  otpCode: string;
  mobilenumber: string;
}

export interface UserInfoDetailModel {
  gender: string;
  aadhaarCardNumber: string;
  state: string;
  district: string;
  address: string;
  pinCode: string;
}

export interface LoginInfo {
  email: string;
  password: string;
}

export interface Status {
  isLoginned: boolean;
  user: UserModel;
  token: Token;
  loginInfo: LoginInfo;
}
