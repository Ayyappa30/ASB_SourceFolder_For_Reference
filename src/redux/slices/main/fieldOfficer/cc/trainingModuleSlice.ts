//redux
import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import APIKit from '../../../../../apiServices';
import {API_END_POINTS} from '../../../../../apiServices/apiEndpoint';

//Api calls
// getCCTrainingModuleListRequest
export const getCCTrainingModuleListRequest: any = createAsyncThunk(
  'getCCTrainingModuleListRequest',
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
        `${API_END_POINTS.getCCTrainingModuleListRequest}?search=${data?.data?.search}&order=ASC&page=${data?.data?.page}&take=10`,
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

// createCCTrainingModuleRequest
export const createCCTrainingModuleRequest: any = createAsyncThunk(
  'createCCTrainingModuleRequest',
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
        `${API_END_POINTS.getCCTrainingModuleListRequest}`,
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

// updateCCTrainingModuleRequest
export const updateCCTrainingModuleRequest: any = createAsyncThunk(
  'updateCCTrainingModuleRequest',
  async (
    data: {
      data: any;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      const response: any = await APIKit().patch(
        `${API_END_POINTS.getCCTrainingModuleListRequest}/${data?.data?.id}`,
        data?.data?.bodyData,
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

// deleteCCTrainingModuleRequest
export const deleteCCTrainingModuleRequest: any = createAsyncThunk(
  'deleteCCTrainingModuleRequest',
  async (
    data: {
      data: any;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      const response: any = await APIKit().delete(
        `${API_END_POINTS.getCCTrainingModuleListRequest}/${data?.data?.id}`,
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

// getCCTrainingModuleLessonListRequest
export const getCCTrainingModuleLessonListRequest: any = createAsyncThunk(
  'getCCTrainingModuleLessonListRequest',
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
        `${API_END_POINTS.getCCTrainingModuleLessonListRequest}/${data?.data.id}?order=ASC&page=${data?.data?.page}&take=10`,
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

// createCCLessonRequest
export const createCCLessonRequest: any = createAsyncThunk(
  'createCCLessonRequest',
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
        `${API_END_POINTS.createCCLessonRequest}`,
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

// deleteCCLessonRequest
export const deleteCCLessonRequest: any = createAsyncThunk(
  'deleteCCLessonRequest',
  async (
    data: {
      data: any;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      const response: any = await APIKit().delete(
        `${API_END_POINTS.createCCLessonRequest}/${data?.data?.id}`,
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

// getCCLessonDetailsRequest
export const getCCLessonDetailsRequest: any = createAsyncThunk(
  'getCCLessonDetailsRequest',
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
        `${API_END_POINTS.createCCLessonRequest}/${data?.data?.id}?trainingId=${data?.data?.trainingId}`,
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

// editCCLessonRequest
export const editCCLessonRequest: any = createAsyncThunk(
  'editCCLessonRequest',
  async (
    data: {
      data: any;
      id: any;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      const response: any = await APIKit().patch(
        `${API_END_POINTS.createCCLessonRequest}/${data?.id}`,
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
interface CCTrainingModuleState {
  isLoading: boolean;
}

const initialState: CCTrainingModuleState = {
  isLoading: false,
};

// Slice
const ccTrainingModuleSlice = createSlice({
  name: 'ccTrainingModuleSlice',
  initialState,
  reducers: {},
  extraReducers: builder => {
    // getCCTrainingModuleListRequest
    builder.addCase(getCCTrainingModuleListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getCCTrainingModuleListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getCCTrainingModuleListRequest.rejected, state => {
      state.isLoading = false;
    });

    // createCCTrainingModuleRequest
    builder.addCase(createCCTrainingModuleRequest.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(createCCTrainingModuleRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(createCCTrainingModuleRequest.rejected, state => {
      state.isLoading = false;
    });

    // updateCCTrainingModuleRequest
    builder.addCase(updateCCTrainingModuleRequest.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(updateCCTrainingModuleRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(updateCCTrainingModuleRequest.rejected, state => {
      state.isLoading = false;
    });

    // deleteCCTrainingModuleRequest
    builder.addCase(deleteCCTrainingModuleRequest.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(deleteCCTrainingModuleRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(deleteCCTrainingModuleRequest.rejected, state => {
      state.isLoading = false;
    });

    // getCCTrainingModuleLessonListRequest
    builder.addCase(getCCTrainingModuleLessonListRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getCCTrainingModuleLessonListRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getCCTrainingModuleLessonListRequest.rejected, state => {
      state.isLoading = false;
    });

    // createCCLessonRequest
    builder.addCase(createCCLessonRequest.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(createCCLessonRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(createCCLessonRequest.rejected, state => {
      state.isLoading = false;
    });

    // deleteCCLessonRequest
    builder.addCase(deleteCCLessonRequest.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(deleteCCLessonRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(deleteCCLessonRequest.rejected, state => {
      state.isLoading = false;
    });

    // getCCLessonDetailsRequest
    builder.addCase(getCCLessonDetailsRequest.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(getCCLessonDetailsRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getCCLessonDetailsRequest.rejected, state => {
      state.isLoading = false;
    });

    // editCCLessonRequest
    builder.addCase(editCCLessonRequest.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(editCCLessonRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(editCCLessonRequest.rejected, state => {
      state.isLoading = false;
    });
  },
});

export default ccTrainingModuleSlice.reducer;
