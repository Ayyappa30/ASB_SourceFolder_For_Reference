//redux
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import APIKit from '../../../../../apiServices';
import { API_END_POINTS } from '../../../../../apiServices/apiEndpoint';

//Api calls

// getCCPotentialISHModuleListRequest
export const getCCPotentialISHModuleListRequest: any = createAsyncThunk(
  'getCCPotentialISHModuleListRequest',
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
        `${API_END_POINTS.getCCPotentialISHModuleListRequest}?search=${data.data.search}&collectionCenter=${data.data.collectionCenter}&cityTownName=${data.data.location}&order=DESC&page=${data.data.page}&take=10`,
      );
      if (response?.status === 200 || response?.status === 201) {
        data.callBack(response.data);
        return response.data;
      }
    } catch (error: any) {
         console.log("error<><><><",error)
      data.errCallBack(error?.message);
      return thunkAPI.rejectWithValue(error?.message ?? 'Unknown error');
    }
  },
);
// getCollectionCenterListRequest
export const getCollectionCenterListRequest: any = createAsyncThunk(
  'getCollectionCenterListRequest',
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
        `${API_END_POINTS.getCollectionCenterListRequest}?order=ASC&page=1&take=1000`,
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
// uploadFarmerAssessmentFormPostApi
export const uploadFarmerAssessmentFormPostApi: any = createAsyncThunk(
  'uploadFarmerAssessmentFormPostApi',
  async (
    data: {
      data: any;
      id:any;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      const response: any = await APIKit().post(
        `${API_END_POINTS.getUploadFarmerAssessmentFormPostApi}/${data?.id}/upload-multiple-esigns`,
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
// getDeclarationFromListRequest
export const getDeclarationFromListRequest: any = createAsyncThunk(
  'getDeclarationFromListRequest',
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
        `${API_END_POINTS.getDeclarationFromListRequest}/${data.data.id}/esigns`,
      );
      if (response?.status === 200 || response?.status === 201) {
        console.log('response',response);
        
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
interface CCPotentialISHModuleState {
  isLoading: boolean;
}

const initialState: CCPotentialISHModuleState = {
  isLoading: false,
};

const ccPotentialISHModuleSlice = createSlice({
    name:'ccPotentialISHModuleSlice',
    initialState: initialState,
    reducers:{},

    extraReducers: builder =>{
        // getCCPotentialISHModuleListRequest
           builder.addCase(getCCPotentialISHModuleListRequest.pending, state => {
             state.isLoading = false;
           });
           builder.addCase(getCCPotentialISHModuleListRequest.fulfilled, state => {
             state.isLoading = false;
           });
           builder.addCase(getCCPotentialISHModuleListRequest.rejected, state => {
             state.isLoading = false;
           });
           
            // getCollectionCenterListRequest
           builder.addCase(getCollectionCenterListRequest.pending, state => {
             state.isLoading = false;
           });
           builder.addCase(getCollectionCenterListRequest.fulfilled, state => {
             state.isLoading = false;
           });
           builder.addCase(getCollectionCenterListRequest.rejected, state => {
             state.isLoading = false;
           });
            // uploadFarmerAssessmentFormPostApi
           builder.addCase(uploadFarmerAssessmentFormPostApi.pending, state => {
             state.isLoading = false;
           });
           builder.addCase(uploadFarmerAssessmentFormPostApi.fulfilled, state => {
             state.isLoading = false;
           });
           builder.addCase(uploadFarmerAssessmentFormPostApi.rejected, state => {
             state.isLoading = false;
           });
    }

})

export default ccPotentialISHModuleSlice.reducer;