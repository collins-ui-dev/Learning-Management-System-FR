import { Navigate } from "react-router-dom";
export default function ProtectedRoute({children,admin=false}){const token=localStorage.getItem("token"); const user=JSON.parse(localStorage.getItem("user")||"null"); if(!token) return <Navigate to="/" replace/>; if(admin && user?.role!=="admin") return <Navigate to="/dashboard" replace/>; return children;}
