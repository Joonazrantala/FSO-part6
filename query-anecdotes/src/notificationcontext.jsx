import { createContext, useReducer } from "react";

const notificationReducer = (state, action) => {
    switch (action.type) {
        case "SETNEW":
            return `anecdote "${action.payload}" created`
        case "SETVOTE":
            return `anecdote "${action.payload}" voted`
        case "SETERROR":
            return "too short anecdote, must have length 5 or more"
        case "CLEAR":
            return ""
        default:
            return state
    }
}

export const notificationContext = createContext()

let timeoutID

export const NotificationContextProvider = (props) => {
    const [notification, notificationDispatch] = useReducer(notificationReducer, "")

    const setNotification = async (type, anecdote) => {
        if (timeoutID) {
            clearTimeout(timeoutID)
        }
        notificationDispatch({ type, payload: anecdote})

        timeoutID = setTimeout(() => {
            notificationDispatch({ type: "CLEAR" })
        }, 5000);
    }

    return (
        <notificationContext.Provider value={[notification, setNotification]}>
            {props.children}
        </notificationContext.Provider>
    )
}