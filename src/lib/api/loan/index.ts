import Axios from 'lib/axios/http';
import Endpoint from './endpoint';
import {
  GenerateCebilOtpModel,
  GetCebilScoreModel,
  RequestLoanModel,
  ValidateCebilOtpModel,
  VerifyBankModel,
} from './model';

const getLoan = () => {
  return Axios.get(Endpoint.getLoan);
};

const generateCebilOtp = (data: GenerateCebilOtpModel) => {
  return Axios.post(Endpoint.generateCebilOtp, data);
};

const validateCebilOtp = (data: ValidateCebilOtpModel) => {
  return Axios.post(Endpoint.validateCebilOtp, data);
};

const getCebilScoreByUserId = (data: GetCebilScoreModel) => {
  return Axios.post(Endpoint.getCebilScoreByUserId, data);
};

const requestLoan = (data: RequestLoanModel) => {
  return Axios.post(Endpoint.requestLoan, data);
};

const verifyBank = (data: VerifyBankModel) => {
  return Axios.post(Endpoint.verifyBank, data);
};

export {
  getLoan,
  verifyBank,
  requestLoan,
  generateCebilOtp,
  validateCebilOtp,
  getCebilScoreByUserId,
};
