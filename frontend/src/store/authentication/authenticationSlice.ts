import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Membro } from 'types';

export type AuthenticationState = {
  membro: Membro | null;
  token: string | null;
  isAuthenticated: boolean;
};

const initialState: AuthenticationState = {
  membro: null,
  token: null,
  isAuthenticated: false
};

const authenticationSlice = createSlice({
  name: 'authentication',
  initialState,
  reducers: {
    loginSuccess(state, action: PayloadAction<{ membro: Membro; token: string }>) {
      state.membro = action.payload.membro;
      state.token = action.payload.token;
      state.isAuthenticated = true;

      // O interceptor do axios lê o token direto do localStorage por
      // simplicidade, então mantemos uma cópia espelhada aqui.
      if (typeof window !== 'undefined') {
        window.localStorage.setItem('biblioteca:token', action.payload.token);
      }
    },
    updateMembro(state, action: PayloadAction<Membro>) {
      state.membro = action.payload;
    },
    logout(state) {
      state.membro = null;
      state.token = null;
      state.isAuthenticated = false;

      if (typeof window !== 'undefined') {
        window.localStorage.removeItem('biblioteca:token');
      }
    }
  }
});

export const { loginSuccess, updateMembro, logout } = authenticationSlice.actions;
export default authenticationSlice.reducer;
