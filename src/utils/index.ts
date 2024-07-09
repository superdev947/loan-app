import { LoanModel } from 'lib/api/loan/model';

export const getTotal = (row: LoanModel) =>
  row.amount * (1 + row.interest * row.months);

export const getMonthly = (row: LoanModel) => getTotal(row) / row.months;
