//redux
import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import APIKit from '../../../../../apiServices';
import {API_END_POINTS} from '../../../../../apiServices/apiEndpoint';

//Api calls
// getCCTrainingModuleListRequest_Farmer
export const getCCTrainingModuleListRequest_Farmer: any = createAsyncThunk(
  'getCCTrainingModuleListRequest_Farmer',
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
        `${API_END_POINTS.getCCTrainingModuleListRequest_Farmer}/${data?.data?.eventId}?search=${data?.data?.search}&order=ASC&page=${data?.data?.page}&take=10`,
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

// getCCTrainingModuleLessonListRequest_Farmer
export const getCCTrainingModuleLessonListRequest_Farmer: any =
  createAsyncThunk(
    'getCCTrainingModuleLessonListRequest_Farmer',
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
          `${API_END_POINTS.getCCTrainingModuleLessonListRequest_Farmer}/${data?.data.id}?search=${data?.data?.search}&order=ASC&page=${data?.data?.page}&take=10&participantId=${data?.data?.participantId}&eventId=${data?.data?.eventId}`,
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

// getCCLessonDetailsRequest_Farmer
export const getCCLessonDetailsRequest_Farmer: any = createAsyncThunk(
  'getCCLessonDetailsRequest_Farmer',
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
        `${API_END_POINTS.getCCLessonDetailsRequest_Farmer}/${data?.data?.lessonId}/${data?.data?.participantId}?eventId=${data?.data?.eventId}`,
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

// ccmarkAsCompleteRequest_Farmer
export const ccmarkAsCompleteRequest_Farmer: any = createAsyncThunk(
  'ccmarkAsCompleteRequest_Farmer',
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
        `${API_END_POINTS.ccmarkAsCompleteRequest_Farmer}`,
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
interface CCTrainingModuleStateFarmer {
  isLoading: boolean;
}

const initialState: CCTrainingModuleStateFarmer = {
  isLoading: false,
};

// Slice
const ccTrainingModuleSliceFarmer = createSlice({
  name: 'ccTrainingModuleSliceFarmer',
  initialState,
  reducers: {},
  extraReducers: builder => {
    // getCCTrainingModuleListRequest_Farmer
    builder.addCase(getCCTrainingModuleListRequest_Farmer.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getCCTrainingModuleListRequest_Farmer.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getCCTrainingModuleListRequest_Farmer.rejected, state => {
      state.isLoading = false;
    });

    // getCCTrainingModuleLessonListRequest_Farmer
    builder.addCase(
      getCCTrainingModuleLessonListRequest_Farmer.pending,
      state => {
        state.isLoading = false;
      },
    );
    builder.addCase(
      getCCTrainingModuleLessonListRequest_Farmer.fulfilled,
      state => {
        state.isLoading = false;
      },
    );
    builder.addCase(
      getCCTrainingModuleLessonListRequest_Farmer.rejected,
      state => {
        state.isLoading = false;
      },
    );

    // getCCLessonDetailsRequest_Farmer
    builder.addCase(getCCLessonDetailsRequest_Farmer.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getCCLessonDetailsRequest_Farmer.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getCCLessonDetailsRequest_Farmer.rejected, state => {
      state.isLoading = false;
    });

    // ccmarkAsCompleteRequest_Farmer
    builder.addCase(ccmarkAsCompleteRequest_Farmer.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(ccmarkAsCompleteRequest_Farmer.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(ccmarkAsCompleteRequest_Farmer.rejected, state => {
      state.isLoading = false;
    });
  },
});

export default ccTrainingModuleSliceFarmer.reducer;
