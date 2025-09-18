import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import APIKit from '../../../../../apiServices';
import { API_END_POINTS } from '../../../../../apiServices/apiEndpoint';
import { FormType } from '../../../../../screens/main/common/traceToPlantation/types';

type TraceState = {
  ttpDataByFarmerId: {
    [farmerId: string]: FormType;
  };
};

const initialState: TraceState = {
  ttpDataByFarmerId: {},
};

export const updateLabourDetailsByFarmID: any = createAsyncThunk(
  'updateLabourDetailsByFarmID',
  async (
    data: {
      body: any;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      const response: any = await APIKit().put(
        `${API_END_POINTS.updateTraceLabourDetailsRequest}`,
        data?.body,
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
export const updateFFBDetailsByFarmID: any = createAsyncThunk(
  'updateFFBDetailsByFarmID',
  async (
    data: {
      body: any;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      const response: any = await APIKit().put(
        `${API_END_POINTS.updateTraceFFBDetailsRequest}`,
        data?.body,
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

export const getTVLocationsListRequest: any = createAsyncThunk(
  'getTVLocationsListRequest',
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
        `${API_END_POINTS.getTVLocationsListRequest}${data?.data?.order}&page=${data?.data?.page}&take=1000`,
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

export const getTVDistrictStateFromLocation: any = createAsyncThunk(
  'getTVDistrictStateFromLocation',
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
        `${API_END_POINTS.getTVDistrictStateFromLocation}${data?.data?.locationName}`,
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
// getTraceFarmerDetailsByID
export const getTraceFarmerDetailsByID: any = createAsyncThunk(
  'getTraceFarmerDetailsByID',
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
        `${API_END_POINTS.getTraceFarmerDetails}/${data?.data?.farmerId}`,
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
// getTraceFarmDetailsByID
export const getTraceFarmDetailsByID: any = createAsyncThunk(
  'getTraceFarmDetailsByID',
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
        `${API_END_POINTS.getFarmDetailsById}/${data?.data?.farmerDetailsId}`,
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
// getTraceLabourDetailsByID
export const getTraceLabourDetailsByID: any = createAsyncThunk(
  'getTraceLabourDetailsByID',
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
        `${API_END_POINTS.getLabourDetailsById}/${data?.data?.farmerDetailsId}`,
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

// getTraceFFBDetailsByID
export const getTraceFFBDetailsByID: any = createAsyncThunk(
  'getTraceFFBDetailsByID',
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
        `${API_END_POINTS.getFFbDetailsByID}/${data?.data?.farmerDetailsId}`,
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
// getTraceFFBDetailsByID
export const generateTraceFarmID: any = createAsyncThunk(
  'generateTraceFarmID',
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
        `${API_END_POINTS.generateFarmID}/${data?.data?.participantID}/${data?.data?.farmNumber}/${data?.data?.collectionCenterId}`,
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
// updateTraceFarmDetails
export const updateTraceFarmDetails: any = createAsyncThunk(
  'updateTraceFarmDetails',
  async (
    data: {
      body: any;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      const response: any = await APIKit().post(
        `${API_END_POINTS.updateTraceFarmDetails}`,
        data?.body,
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
// updateTraceFarmDetails
export const updateTraceFarmerDetails: any = createAsyncThunk(
  'updateTraceFarmerDetails',
  async (
    data: {
      body: any;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      const response: any = await APIKit().post(
        `${API_END_POINTS.updateTraceFarmerDetails}`,
        data?.body,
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

// getTraceLabourDetailsByID
export const getTraceDocumentDetailsByID: any = createAsyncThunk(
  'getTraceDocumentDetailsByID',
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
        `${API_END_POINTS.getDocumentsOfTraceToFarm}${data?.data?.farmerId}`,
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
export const updateTraceDocumentDetailsByID: any = createAsyncThunk(
  'updateTraceDocumentDetailsByID',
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
        `${API_END_POINTS.updateDocumentOfTraceFarm}${data?.data?.farmerId}`,
        data?.data?.body,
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
// getTraceFarmDetailsByID
export const deleteTraceFarmDetailsByID: any = createAsyncThunk(
  'deleteTraceFarmDetailsByID',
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
        `${API_END_POINTS.deleteFarmDetails}/${data?.data?.farmerDetailsId}`,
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

const ttpDataSlice = createSlice({
  name: 'ttpData',
  initialState,
  reducers: {
    upsertTraceData: (
      state,
      action: PayloadAction<{ farmerId: string; data: Partial<FormType> }>,
    ) => {
      const { farmerId, data } = action.payload;
      const existing = state.ttpDataByFarmerId[farmerId];

      if (!existing) {
        // Insert as new
        state.ttpDataByFarmerId[farmerId] = data as FormType;
      } else {
        // Merge into existing
        state.ttpDataByFarmerId[farmerId] = {
          ...existing,
          ...data,
          farmerDetails: {
            ...existing.farmerDetails,
            ...data.farmerDetails,
          },
          farmDetails: data.farmDetails ?? existing.farmDetails,
          labourDetails: data.labourDetails ?? existing.labourDetails,
          ffbDetails: data.ffbDetails ?? existing.ffbDetails,
        };
      }
    },
    resetTraceData: (state, action:PayloadAction<boolean>) => {
      state.ttpDataByFarmerId = {};
    },
  },
  extraReducers: builder => {
    // getTVLocationsListRequest
    builder.addCase(getTVLocationsListRequest.pending, state => { });
    builder.addCase(getTVLocationsListRequest.fulfilled, state => { });
    builder.addCase(getTVLocationsListRequest.rejected, state => { });

    // getTVDistrictStateFromLocation
    builder.addCase(getTVDistrictStateFromLocation.pending, state => {});
    builder.addCase(getTVDistrictStateFromLocation.fulfilled, state => {});
    builder.addCase(getTVDistrictStateFromLocation.rejected, state => {});
  },
});

export const {upsertTraceData,resetTraceData} = ttpDataSlice.actions;

export default ttpDataSlice.reducer;
