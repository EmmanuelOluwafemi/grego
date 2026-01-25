import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface User {
  _creationTime: number;
  _id: string;
  createdAt: number;
  email: string;
  emailVerified: boolean;
  image: string | null;
  name: string | null;
  updatedAt: number;
}

interface ProfileState {
  currentUser: User | null;
}

const initialState: ProfileState = {
  currentUser: null,
};

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User>) => {
      state.currentUser = action.payload;
    },
    clearUser: (state) => {
      state.currentUser = null;
    },
    updateUser: (state, action: PayloadAction<Partial<User>>) => {
      if (state.currentUser) {
        state.currentUser = { ...state.currentUser, ...action.payload };
      }
    },
  },
});

export const { setUser, clearUser, updateUser } = profileSlice.actions;
export default profileSlice.reducer;
