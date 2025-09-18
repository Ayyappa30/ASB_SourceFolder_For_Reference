//redux
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import APIKit from '../../../../../apiServices';
import { API_END_POINTS } from '../../../../../apiServices/apiEndpoint';

//Api calls
// getTvProgressStatusRequest
export const getTvProgressStatusRequest: any = createAsyncThunk(
  'getTvProgressStatusRequest',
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
        `${API_END_POINTS.getTvProgressStatusRequest}${data?.data?.participantId}`,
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
interface TvFarmerSliceState {
  isLoading: boolean;
  tvProgressStatus: any;
}

const initialState: TvFarmerSliceState = {
  isLoading: false,
  tvProgressStatus: [],
};

// Slice
const tvFarmerSlice = createSlice({
  name: 'tvFarmerSlice',
  initialState,
  reducers: {},
  extraReducers: builder => {
    // getTvProgressStatusRequest
    builder.addCase(getTvProgressStatusRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getTvProgressStatusRequest.fulfilled, (state, action) => {
      state.isLoading = false;
      state.tvProgressStatus = action?.payload;
    });
    builder.addCase(getTvProgressStatusRequest.rejected, state => {
      state.isLoading = false;
    });
  },
});

// Export actions and reducer

export default tvFarmerSlice.reducer;
