//redux
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import APIKit from '../../../../../apiServices';
import { API_END_POINTS } from '../../../../../apiServices/apiEndpoint';

//Api calls
// getMonthlyReportRequest
export const getMonthlyReportRequest: any = createAsyncThunk(
  'getMonthlyReportRequest',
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
        `${API_END_POINTS.getMonthlyReportRequest}?moduleName=${data?.data?.type}`,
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

// download report
export const downloadEventReport: any = createAsyncThunk(
  'downloadEventReport',
  async (
    data: {
      data: any;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      const response: any = await APIKit().post(
        `${API_END_POINTS.downloadEventReport}`,
        data?.data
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
// getReportsEventListRequest
export const getReportsEventListRequest: any = createAsyncThunk(
  'getReportsEventListRequest',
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
        `${API_END_POINTS.getReportsEventListRequest}?page=${data?.data?.page}&take=10&order=DESC`,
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

// getReportsParticipantListRequest
export const getReportsParticipantListRequest: any = createAsyncThunk(
  'getReportsParticipantListRequest',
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
        `${API_END_POINTS.getReportsParticipantListRequest}?order=DESC&page=${data?.data?.page}&take=10`,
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

// uploadReport
export const uploadReport: any = createAsyncThunk(
  'uploadReport',
  async (
    data: {
      data: any;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      const response: any = await APIKit().post(
        `${API_END_POINTS.uploadReport}`,
        data?.data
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
interface DiffusionReportsAndAnalyticsModuleState {
  isLoading: boolean;
}

const initialState: DiffusionReportsAndAnalyticsModuleState = {
  isLoading: false,
};

// Slice
const diffusionReportsAndAnalyticsModuleSlice = createSlice({
  name: 'diffusionReportsAndAnalyticsModuleSlice',
  initialState,
  reducers: {},
  extraReducers: builder => {
    // getMonthlyReportRequest
    builder.addCase(getMonthlyReportRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getMonthlyReportRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getMonthlyReportRequest.rejected, state => {
      state.isLoading = false;
    });
    // downloadEventReport
      builder.addCase(downloadEventReport.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(downloadEventReport.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(downloadEventReport.rejected, state => {
      state.isLoading = false;
    });

    // getReportsEventListRequest
    builder.addCase(getReportsEventListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getReportsEventListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getReportsEventListRequest.rejected, state => {
      state.isLoading = false;
    });

    // getReportsParticipantListRequest
    builder.addCase(getReportsParticipantListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getReportsParticipantListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getReportsParticipantListRequest.rejected, state => {
      state.isLoading = false;
    });

    // uploadReport
    builder.addCase(uploadReport.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(uploadReport.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(uploadReport.rejected, state => {
      state.isLoading = false;
    });
  },
});

// Export actions and reducer

export default diffusionReportsAndAnalyticsModuleSlice.reducer;
