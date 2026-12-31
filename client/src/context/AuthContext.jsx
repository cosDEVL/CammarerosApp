import { createContext, useReducer, Children, useCallback } from "react";


export const AuthContext = createContext();
const AuthProvider = ({ children }) => {

    const authReducer = useCallback((state, action) => {
        switch (action.type) {
            case "LOGIN": 
                return { isAuth: Boolean(action.payload.user), userRole: action.payload.user.role }
            case "LOGOUT":
                return { isAuth: false }
            default: 
                return state;
        }
    }, []);

    const [authState, authDispatch] = useReducer(authReducer, { isAuth: false });

    return (
        <AuthContext.Provider value={ { authState, authDispatch } } >
            {children}
        </AuthContext.Provider>
    )
}


export default AuthProvider;