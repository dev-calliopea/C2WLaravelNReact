import { Outlet, Navigate } from 'react-router-dom'
import Cookies from 'js-cookie';


const PrivateRoutesAdmin = () => {
  const isAdmin = Cookies.get('admin') === 'true';
  
    return isAdmin ? <Outlet /> : <Navigate to="/home" />;
  };

export default PrivateRoutesAdmin