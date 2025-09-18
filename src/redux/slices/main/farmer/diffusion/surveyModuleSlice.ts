//redux
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import APIKit from '../../../../../apiServices';
import { API_END_POINTS } from '../../../../../apiServices/apiEndpoint';


export const getSurveyQuestion_farmer: any = createAsyncThunk(
  'getSurveyQuestion_farmer',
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
        `${API_END_POINTS.getSurveyQuestion_farmer}/${data?.data?.id}`,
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


//getSurveyResponse_farmer
export const getSurveyResponse_farmer: any = createAsyncThunk(
  'getSurveyResponse_farmer',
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
        `${API_END_POINTS.getSurveyResponse_farmer}/${data?.data?.eventId}/${data?.data?.partcipantId}?surveyId=${data?.data?.surveyId}`,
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

// submitConsentOfSurveyRequest
export const submitConsentOfSurveyRequest: any = createAsyncThunk(
  'submitConsentOfSurveyRequest',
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
        `${API_END_POINTS.submitConsentOfSurveyRequest}`,
        data.data,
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
interface DiffusionFormerSurveyQuestion {
  isQuestionLoading: boolean;
}

const initialState: DiffusionFormerSurveyQuestion = {
  isQuestionLoading: false,
};

// Slice
const diffusionSurveyModuleSlice = createSlice({
  name: 'diffusionEventModuleSlice',
  initialState,
  reducers: {},
  extraReducers: builder => {
    // getScheduledEventListRequest
    builder.addCase(getSurveyQuestion_farmer.pending, state => {
      state.isQuestionLoading = false;
    });
    builder.addCase(getSurveyQuestion_farmer.fulfilled, state => {
      state.isQuestionLoading = false;
    });
    builder.addCase(getSurveyQuestion_farmer.rejected, state => {
      state.isQuestionLoading = false;
    });
  },
});

// Export actions and reducer

export default diffusionSurveyModuleSlice.reducer;