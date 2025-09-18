//redux
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import APIKit from '../../../../../apiServices';
import { API_END_POINTS } from '../../../../../apiServices/apiEndpoint';

//Api calls
// getTTPDataReportsListRequest
export const getTTPDataReportsListRequest: any = createAsyncThunk(
  'getTTPDataReportsListRequest',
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
        `${API_END_POINTS.getTTPDataReportsListRequest}?page=${data?.data?.page}&take=10&order=DESC`,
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

// getReportsListRequest
export const getReportsListRequest: any = createAsyncThunk(
  'getReportsListRequest',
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
        `${API_END_POINTS.getReportsListRequest}?page=${data?.data?.page}&take=10&order=DESC`,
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

// getReportsCountRequest
export const getReportsCountRequest: any = createAsyncThunk(
  'getReportsCountRequest',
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
        `${API_END_POINTS.getReportsCountRequest}?type=${data?.data?.type}`,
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

// getApprovedReportsListRequest
export const getApprovedReportsListRequest: any = createAsyncThunk(
  'getApprovedReportsListRequest',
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
        `${API_END_POINTS.getApprovedReportsListRequest}&page=${data?.data?.page}&take=10&order=DESC`,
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

// reportsDownloadRequest
export const reportsDownloadRequest: any = createAsyncThunk(
  'reportsDownloadRequest',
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
        `${API_END_POINTS.reportsDownloadRequest}`,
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

// Define the initial state
interface TvReportsModuleSlice {
  isLoading: boolean;
}

const initialState: TvReportsModuleSlice = {
  isLoading: false,
};

// Slice
const tvReportsModuleSlice = createSlice({
  name: 'tvReportsModuleSlice',
  initialState,
  reducers: {},
  extraReducers: builder => {
    // getTTPDataReportsListRequest
    builder.addCase(getTTPDataReportsListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getTTPDataReportsListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getTTPDataReportsListRequest.rejected, state => {
      state.isLoading = false;
    });

    // getReportsListRequest
    builder.addCase(getReportsListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getReportsListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getReportsListRequest.rejected, state => {
      state.isLoading = false;
    });

    // getReportsCountRequest
    builder.addCase(getReportsCountRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getReportsCountRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getReportsCountRequest.rejected, state => {
      state.isLoading = false;
    });

    // getApprovedReportsListRequest
    builder.addCase(getApprovedReportsListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getApprovedReportsListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getApprovedReportsListRequest.rejected, state => {
      state.isLoading = false;
    });

    // reportsDownloadRequest
    builder.addCase(reportsDownloadRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(reportsDownloadRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(reportsDownloadRequest.rejected, state => {
      state.isLoading = false;
    });
  },
});

// Export actions and reducer

export default tvReportsModuleSlice.reducer;
