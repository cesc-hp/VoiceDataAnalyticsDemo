import {createSlice} from '@reduxjs/toolkit'

export const appSlice = createSlice({
    name: 'app', initialState: {
        state: {
            perPage: 10,
            pagination: {
                discoveredParaphrases: 10,
                explorationTopics: 10
            }
        }
    }, reducers: {
        setPagination: (state, ...rest) => {
            let payload = rest[0].payload
            state.state = {
                ...(state.state),
                pagination: {
                    ...(state.state.pagination),
                    [payload]: state.state.pagination[payload] + state.state.perPage
                }
            }
        }
    }
})

export const {setPagination} = appSlice.actions

export default appSlice.reducer