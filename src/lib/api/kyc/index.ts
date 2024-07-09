import Axios from 'lib/axios/http';
import { FormDataType } from 'types';
import Endpoint from './endpoint';
import { CaptchaModel, OtpModel, PanModel } from './model';

const indianOcr = (data: FormDataType) => {
  return Axios.post(Endpoint.indianOcr, data);
};

const verifyCaptcha = (data: CaptchaModel) => {
  return Axios.post(Endpoint.verifyCaptcha, data);
};

const verifyKycOtp = (data: OtpModel) => {
  return Axios.post(Endpoint.verifyOtp, data);
};

const verifyPanCode = (data: PanModel) => {
  return Axios.post(Endpoint.verifyPanCode, data);
};

const verifyFaceMatch = (data: FormDataType) => {
  return Axios.post(Endpoint.verifyFaceMatch, data);
};

export {
  indianOcr,
  verifyCaptcha,
  verifyKycOtp,
  verifyPanCode,
  verifyFaceMatch,
};
