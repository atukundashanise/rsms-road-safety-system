import { useSelector, useDispatch } from 'react-redux';
import { loginUser, logoutUser, loadUser } from '../redux/slices/authSlice';
export const useAuth = () => {
  const dispatch = useDispatch();
  const { user, isAuthenticated, loading, error } = useSelector(s => s.auth);
  return { user, isAuthenticated, loading, error,
    login: (c) => dispatch(loginUser(c)),
    logout: () => dispatch(logoutUser()),
    loadUser: () => dispatch(loadUser()),
  };
};
