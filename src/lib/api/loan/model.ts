export interface GenerateCebilOtpModel {
  userId: string;
}
export interface GetCebilScoreModel {
  userId: string;
}

export interface ValidateCebilOtpModel {
  userId: string;
  otpCode: string;
}

export interface RequestLoanModel {
  purpose: string;
  interest: number;
  months: number;
  amount: number;
}

export interface LoanModel {
  purpose: string;
  interest: number;
  months: number;
  amount: number;
  status: string;
  nextAt: Date;
  startedAt: Date;
}

export interface VerifyBankModel {
  accountNumber: string;
  accountHolderName: string;
  ifscCode: string;
}
