//redux
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import APIKit from '../../../../../apiServices';
import { API_END_POINTS } from '../../../../../apiServices/apiEndpoint';

//Api calls
// getApprovalListRequest
export const getApprovalListRequest: any = createAsyncThunk(
  'getApprovalListRequest',
  async (
    data: {
      data: any;
      page: any;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      const response: any = await APIKit().post(
        `${API_END_POINTS.getApprovalListRequest}?page=${data?.page}&take=10&order=DESC`,
        data?.data,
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

// getApprovalsParticipantDetailsRequest
export const getApprovalsParticipantDetailsRequest: any = createAsyncThunk(
  'getApprovalsParticipantDetailsRequest',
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
        `${API_END_POINTS.getApprovalsParticipantDetailsRequest}/${data?.data}`,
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
interface DiffusionApprovalsModuleState {
  isLoading: boolean;
}

const initialState: DiffusionApprovalsModuleState = {
  isLoading: false,
};

// Slice
const diffusionApprovalsModuleSlice = createSlice({
  name: 'diffusionApprovalsModuleSlice',
  initialState,
  reducers: {},
  extraReducers: builder => {
    // getApprovalListRequest
    builder.addCase(getApprovalListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getApprovalListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getApprovalListRequest.rejected, state => {
      state.isLoading = false;
    });

    // getApprovalsParticipantDetailsRequest
    builder.addCase(getApprovalsParticipantDetailsRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getApprovalsParticipantDetailsRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getApprovalsParticipantDetailsRequest.rejected, state => {
      state.isLoading = false;
    });
  },
});



export default diffusionApprovalsModuleSlice.reducer;
