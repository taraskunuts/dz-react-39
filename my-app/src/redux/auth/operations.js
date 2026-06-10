import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { setAuthHeader, clearAuthHeader } from "./axios";

axios.defaults.baseURL = "https://connections-api.goit.global";

export const register = createAsyncThunk("auth/register", async (data, thunkAPI) => {
  try {
    const res = await axios.post("/users/signup", data);
    setAuthHeader(res.data.token);
    return res.data;
  } catch (e) {
  console.log("FULL ERROR:", e.response?.data);
  console.log("STATUS:", e.response?.status);
  return thunkAPI.rejectWithValue(e.response?.data);
}
});

export const login = createAsyncThunk("auth/login", async (data, thunkAPI) => {
  try {
    const res = await axios.post("/users/login", data);
    setAuthHeader(res.data.token);
    return res.data;
  } catch (e) {
    return thunkAPI.rejectWithValue(e.message);
  }
});

export const logout = createAsyncThunk("auth/logout", async (_, thunkAPI) => {
  try {
    await axios.post("/users/logout");
    clearAuthHeader();
  } catch (e) {
    return thunkAPI.rejectWithValue(e.message);
  }
});