import { useContext, useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const PrivateRoute = ({ children }) => {
    const { handleCheckAuth } = useContext(AuthContext);
    const [isAuth, setIsAuth] = useState(null);

    useEffect(() => {
        const verify = async () => {
            const ok = await handleCheckAuth();
            setIsAuth(ok);
        };
        verify();
    }, [handleCheckAuth]);

    if (isAuth === null) return null;

    return isAuth ? children : <Navigate to="/login" />;
};

export default PrivateRoute;