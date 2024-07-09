import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { LoginInfo, Status, Token, UserModel } from '../../api/auth/model';

const initalUser: UserModel = {
  id: 0,
  _id: '',
  email: '',
  username: '',
  firstname: '',
  lastname: '',
  mobilenumber: '',
  careof: '',
  district: '',
  dob: '',
  gender: '',
  house: '',
  landmark: '',
  locality: '',
  name: '',
  photo: '',
  selfiePhoto: '',
  pincode: '',
  postOffice: '',
  state: '',
  status: '',
  street: '',
  subDistrict: '',

  ifscCode: '',
  accountNumber: '',
  accountHolderName: '',
  totalPaid: 0,
  totalDue: 0,
  idVerified: false,
  references: [],
};

const initialState: Status = {
  isLoginned: true,
  user: initalUser,
  token: {},
  loginInfo: {
    email: '',
    password: '',
  },
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    reset: () => initialState,
    logout: (state) => {
      state.user = initalUser;
      state.token = {};
      state.isLoginned = false;
    },
    setUser(state, action: PayloadAction<UserModel>) {
      state.user = { ...action.payload };
      state.isLoginned = true;
    },
    setToken(state, action: PayloadAction<Token>) {
      state.token = { ...action.payload };
    },
    setLoginEmail(state, action: PayloadAction<LoginInfo>) {
      state.loginInfo = { ...action.payload };
    },
  },
});

export const { reset, logout, setUser, setToken, setLoginEmail } =
  authSlice.actions;
export default authSlice.reducer;
