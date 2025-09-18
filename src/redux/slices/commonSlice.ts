//redux
import {createAsyncThunk, createSlice, PayloadAction} from '@reduxjs/toolkit';
import APIKit from '../../apiServices';
import {API_END_POINTS} from '../../apiServices/apiEndpoint';
import {generateQuery} from '../../utility/common';

//Api calls
export const getAllDropdownOptions: any = createAsyncThunk(
  'getAllDropdownOptions',
  async (
    data: {
      query: any;
      callBack: (response: any) => void;
      errCallBack: (response: any) => void;
    },
    thunkAPI,
  ) => {
    try {
      let query = '';
      if (Object.keys(data?.query)?.length !== 0) {
        query = generateQuery(data?.query);
      }
      const response: any = await APIKit().get(
        `${API_END_POINTS.getAllDropdownOptions}?${query}`,
      );
      if (response?.status === 200 || response?.status === 201) {
        return response.data;
      }
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error?.message ?? 'Unknown error');
    }
  },
);

// getProfileRequest
export const getProfileRequest: any = createAsyncThunk(
  'getProfileRequest',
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
        `${API_END_POINTS.getProfileRequest}`,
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

// updateProfileRequest
export const updateProfileRequest: any = createAsyncThunk(
  'updateProfileRequest',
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
        `${API_END_POINTS.updateProfileRequest}`,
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

// getCityTownRequest
export const getCityTownRequest: any = createAsyncThunk(
  'getCityTownRequest',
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
        `${API_END_POINTS.getCityTownRequest}${data?.data?.order}&page=${data?.data?.page}&take=1000`,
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

// getDistrictStateFromLocation
export const getDistrictStateFromLocation: any = createAsyncThunk(
  'getDistrictStateFromLocation',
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
        `${API_END_POINTS.getDistrictStateFromLocation}${data?.data?.locationName}`,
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

// getSettingsRequest
export const getSettingsRequest: any = createAsyncThunk(
  'getSettingsRequest',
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
        `${API_END_POINTS.getSettingsRequest}`,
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

// updateSettingsRequest
export const updateSettingsRequest: any = createAsyncThunk(
  'updateSettingsRequest',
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
        `${API_END_POINTS.getSettingsRequest}`,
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

// getAppVersionDetailsRequest
export const getAppVersionDetailsRequest: any = createAsyncThunk(
  'getAppVersionDetailsRequest',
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
        `${API_END_POINTS.getAppVersionDetailsRequest}${data?.data?.os}`,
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
interface CommonState {
  isLoading: boolean;
  role: string;
  isAppLockEnabled: boolean;
  dropDownOptions: any;
  collectionCenters: any;
}

const initialState: CommonState = {
  isLoading: false,
  role: '',
  isAppLockEnabled: false,
  dropDownOptions: null,
  collectionCenters: [],
};

// Slice
const commonSlice = createSlice({
  name: 'common',
  initialState,
  reducers: {
    updateRole: (state, action: PayloadAction<string>) => {
      state.role = action.payload;
    },
    updateAppLockStatus: (state, action: PayloadAction<boolean>) => {
      state.isAppLockEnabled = action.payload;
    },
    updateCollectionCenters: (state, action: PayloadAction<any>) => {
      state.collectionCenters = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(getAllDropdownOptions.pending, state => {
        state.isLoading = true;
      })
      .addCase(getAllDropdownOptions.fulfilled, (state, action) => {
        state.isLoading = false;
        state.dropDownOptions = action.payload;
      })
      .addCase(getAllDropdownOptions.rejected, state => {
        state.isLoading = false;
      });

    // getProfileRequest
    builder.addCase(getProfileRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getProfileRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getProfileRequest.rejected, state => {
      state.isLoading = false;
    });

    // updateProfileRequest
    builder.addCase(updateProfileRequest.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(updateProfileRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(updateProfileRequest.rejected, state => {
      state.isLoading = false;
    });

    // getCityTownRequest
    builder.addCase(getCityTownRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getCityTownRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getCityTownRequest.rejected, state => {
      state.isLoading = false;
    });

    // getSettingsRequest
    builder.addCase(getSettingsRequest.pending, state => {
      state.isLoading = false;
    });
    builder.addCase(getSettingsRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getSettingsRequest.rejected, state => {
      state.isLoading = false;
    });

    // updateSettingsRequest
    builder.addCase(updateSettingsRequest.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(updateSettingsRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(updateSettingsRequest.rejected, state => {
      state.isLoading = false;
    });

    //getAppVersionDetailsRequest
    builder.addCase(getAppVersionDetailsRequest.pending, state => {
      state.isLoading = true;
    });
    builder.addCase(getAppVersionDetailsRequest.fulfilled, state => {
      state.isLoading = false;
    });
    builder.addCase(getAppVersionDetailsRequest.rejected, state => {
      state.isLoading = false;
    });
  },
});

// Export actions and reducer
export const {updateRole, updateAppLockStatus, updateCollectionCenters} =
  commonSlice.actions;

export default commonSlice.reducer;
