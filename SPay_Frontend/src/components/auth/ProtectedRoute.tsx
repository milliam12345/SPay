import { Navigate } from "react-router";

interface Props {
  children: JSX.Element; 
}

export default function ProtectedRoute({ children }: Props) {
  const token = localStorage.getItem("token");
    if (!token) {
        return <Navigate to="/signin" replace />;
    }
    return children;
}