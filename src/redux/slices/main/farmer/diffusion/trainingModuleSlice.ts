//redux
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import APIKit from '../../../../../apiServices';
import { API_END_POINTS } from '../../../../../apiServices/apiEndpoint';

//Api calls
// getTrainingModuleListRequest_Farmer
export const getTrainingModuleListRequest_Farmer: any = createAsyncThunk(
  'getTrainingModuleListRequest_Farmer',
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
        `${API_END_POINTS.getTrainingModuleListRequest_Farmer}${data?.data?.order}&page=${data?.data?.page}&take=10&search=${data?.data?.searchValue}`,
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

// getLessonModuleListRequest_Farmer
export const getLessonModuleListRequest_Farmer: any = createAsyncThunk(
  'getLessonModuleListRequest_Farmer',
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
        `${API_END_POINTS.getLessonModuleListRequest_Farmer}${data?.data?.id}?search=${data?.data?.searchValue}&order=${data?.data?.order}&page=${data?.data?.page}&take=10`,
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

// getLessonDetailsRequest_Farmer
export const getLessonDetailsRequest_Farmer: any = createAsyncThunk(
  'getLessonDetailsRequest_Farmer',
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
        `${API_END_POINTS.getLessonDetailsRequest_Farmer}/${data?.data?.lessonId}/${data?.data?.participantId}`,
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

// markAsCompleteRequest
export const markAsCompleteRequest: any = createAsyncThunk(
  'markAsCompleteRequest',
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
        `${API_END_POINTS.markAsCompleteRequest}`,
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
interface DiffusionTrainingModuleStateFarmer {
  isLoading: boolean;
}

const initialState: DiffusionTrainingModuleStateFarmer = {
  isLoading: false,
};

// Slice
const diffusionTrainingModuleSliceFarmer = createSlice({
  name: 'diffusionTrainingModuleSliceFarmer',
  initialState,
  reducers: {},
  extraReducers: builder => {
    // getTrainingModuleListRequest_Farmer
    builder.addCase(getTrainingModuleListRequest_Farmer.pending, state => {});
    builder.addCase(getTrainingModuleListRequest_Farmer.fulfilled, state => {});
    builder.addCase(getTrainingModuleListRequest_Farmer.rejected, state => {});

    // getLessonModuleListRequest_Farmer
    builder.addCase(getLessonModuleListRequest_Farmer.pending, state => {});
    builder.addCase(getLessonModuleListRequest_Farmer.fulfilled, state => {});
    builder.addCase(getLessonModuleListRequest_Farmer.rejected, state => {});

    // getLessonDetailsRequest_Farmer
    builder.addCase(getLessonDetailsRequest_Farmer.pending, state => {});
    builder.addCase(getLessonDetailsRequest_Farmer.fulfilled, state => {});
    builder.addCase(getLessonDetailsRequest_Farmer.rejected, state => {});
  },
});

// Export actions and reducer

export default diffusionTrainingModuleSliceFarmer.reducer;
