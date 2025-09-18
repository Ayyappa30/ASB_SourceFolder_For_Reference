import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import APIKit from '../../../../../apiServices';
import { API_END_POINTS } from '../../../../../apiServices/apiEndpoint';

// getParticipantsDetails_Farmer
export const getParticipantsDetails_Farmer: any = createAsyncThunk(
  'getParticipantsDetails_Farmer',
  async (
    data: {
      data: any;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      const response: any = await APIKit().get(
        `${API_END_POINTS.getParticipantsDetails_Farmer}`,
      );
      if (response?.status === 200 || response?.status === 201) {
        data.callBack(response.data);
        return response.data;
      }
    } catch (error: any) {
      data.errCallBack(error?.message);
      return thunkAPI.rejectWithValue(error?.message ?? 'Unknown error');
    }
  },
);

// getParticipantsHomePageDetails_Farmer
export const getParticipantsHomePageDetails_Farmer: any = createAsyncThunk(
  'getParticipantsHomePageDetails_Farmer',
  async (
    data: {
      data: any;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      const response: any = await APIKit().get(
        `${API_END_POINTS.getParticipantsHomePageDetails_Farmer}`,
      );
      if (response?.status === 200 || response?.status === 201) {
        data.callBack(response.data);
        return response.data;
      }
    } catch (error: any) {
      data.errCallBack(error?.message);
      return thunkAPI.rejectWithValue(error?.message ?? 'Unknown error');
    }
  },
);

// Define the initial state
interface AuthState {
  farmerHomePageDetails: any;
  isLoading: boolean;
  farmerDetails: any;
  farmerPiller: string;
}

const initialState: AuthState = {
  farmerHomePageDetails: {},
  isLoading: false,
  farmerDetails: {},
  farmerPiller: 'diffusion',
};

// Slice
const homeSlice = createSlice({
  name: 'home',
  initialState,
  reducers: {
    updateFarmerPiller: (state, action: PayloadAction<string>) => {
      state.farmerPiller = action.payload;
    },
  },
  extraReducers: builder => {
    // getParticipantsHomePageDetails_Farmer
    builder.addCase(getParticipantsHomePageDetails_Farmer.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(
      getParticipantsHomePageDetails_Farmer.fulfilled,
      (state, action) => {
        console.log(action?.payload);
        state.farmerHomePageDetails = action?.payload;
        state.isLoading = false;
      },
    );
    builder.addCase(getParticipantsHomePageDetails_Farmer.rejected, state => {
      state.isLoading = false;
    });
    builder.addCase(getParticipantsDetails_Farmer.pending, state => {
      state.isLoading = true;
    });

    builder.addCase(
      getParticipantsDetails_Farmer.fulfilled,
      (state, action) => {
        console.log(action?.payload);
        state.farmerDetails = action?.payload;
        state.isLoading = false;
      },
    );
    builder.addCase(getParticipantsDetails_Farmer.rejected, state => {
      state.isLoading = false;
    });
  },
});

// Export actions and reducer
export const {updateFarmerPiller} = homeSlice.actions;

export default homeSlice.reducer;
