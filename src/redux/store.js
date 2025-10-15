import {configureStore} from '@reduxjs/toolkit'
import dataReducer from './reducers/dataSlice'
import appReducer from './reducers/appSlice'

export default configureStore({
    reducer: {
        app: appReducer,
        data: dataReducer
    }
})