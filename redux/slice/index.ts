import { Reducer } from "@reduxjs/toolkit";
import profileReducer from "./profileSlice";

export const slices: Record<string, Reducer> = {
  profile: profileReducer,
};