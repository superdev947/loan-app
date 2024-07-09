import {
  SigninModel,
  UserRegisterOrUpdateModel,
  UserVerifyOtpFModel,
  UserVerifyOtpModel,
} from './model';
import Endpoint from './endpoint';
import Axios from '../../axios/http';
import { FormDataType, Reference } from 'types';

const signup = (data: UserRegisterOrUpdateModel) => {
  return Axios.post(Endpoint.signup, data);
};

const signin = (data: SigninModel) => {
  return Axios.post(Endpoint.sign, data);
};

const forgotPassword = (data: { mobilenumber: string }) => {
  return Axios.post(Endpoint.forgotPassword, data);
};

const resetPassword = (data: { userId: string; password: string }) => {
  return Axios.post(Endpoint.resetPassword, data);
};

const sendOtp = (data: { mobilenumber: string }) => {
  return Axios.post(Endpoint.sendOTP, data);
};

const verifyOtp = (data: UserVerifyOtpModel) => {
  return Axios.post(Endpoint.verifyOTP, data);
};

const verifyOTPF = (data: UserVerifyOtpFModel) => {
  return Axios.post(Endpoint.verifyOTPF, data);
};

const getUser = () => {
  return Axios.get(Endpoint.getUser);
};

const checkAuth = () => {
  return Axios.get(Endpoint.checkAuth);
};

const updateProfile = (
  data:
    | FormDataType
    | {
        firstName?: string;
        lastName?: string;
        dob?: string;
        gender?: string;
        landmark?: string;
        locality?: string;
        pincode?: string;
        postOffice?: string;
        references?: Reference[];
      }
) => {
  return Axios.put(Endpoint.updateProfile, data);
};

export {
  signin,
  signup,
  forgotPassword,
  resetPassword,
  checkAuth,
  sendOtp,
  verifyOtp,
  verifyOTPF,
  getUser,
  updateProfile,
};
