import { createSlice } from "@reduxjs/toolkit"

const notificationSlice = createSlice({
    name: "notification",
    initialState: "Hello world",
    reducers: {
        setNotification(state, action) {
            return action.payload
        },
        clearNotification(state, action) {
            return ""
        }
    }
})

export const { setNotification, clearNotification } = notificationSlice.actions

let timeoutId

export const newNotification = (not, time) => {
    return async dispatch => {
        if (timeoutId) {
        clearTimeout(timeoutId)
        }

        dispatch(setNotification(`You voted for ${not}`))
        timeoutId = setTimeout(() => {
        dispatch(clearNotification())
        }, time * 1000);
    }
}
export default notificationSlice.reducer