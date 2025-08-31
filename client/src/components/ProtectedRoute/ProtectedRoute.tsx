import {useContext} from "react";
import {Navigate}  from "react-router-dom";
import {AuthContext} from "../../context/AuthContext.ts";
import type {ReactElement} from "react";

function ProtectedRoute({children}: {children: ReactElement}): ReactElement {
    const {user} = useContext(AuthContext);

    return user ? children : <Navigate to="/login"></Navigate>
}

export default ProtectedRoute;