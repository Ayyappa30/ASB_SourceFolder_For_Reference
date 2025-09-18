

//redux
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import APIKit from '../../../../../apiServices';
import { API_END_POINTS } from '../../../../../apiServices/apiEndpoint';

//Api calls
// getFarmerDetails
export const getFarmerDetails: any = createAsyncThunk(
  'getFarmerDetails',
  async (
    data: {
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      const response: any = await APIKit().get(
        `${API_END_POINTS.getFarmerDetails}`);
      
      console.log(" formerDetails",response);
      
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
interface DiffusionFormerEventModuleState {
  isLoading: boolean;
}

const initialState: DiffusionFormerEventModuleState = {
  isLoading: false,
};

// Slice
const diffusionEventModuleSlice = createSlice({
  name: 'diffusionEventModuleSlice',
  initialState,
  reducers: {},
  extraReducers: builder => {
    // getScheduledEventListRequest
    builder.addCase(getFarmerDetails.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getFarmerDetails.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getFarmerDetails.rejected, state => {
      state.isLoading = false;
    });
  },
});

// Export actions and reducer

export default diffusionEventModuleSlice.reducer;
