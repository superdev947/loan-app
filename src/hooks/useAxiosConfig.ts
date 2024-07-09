import { useEffect, useState } from 'react';
import { checkAuth } from 'lib/api';
import { dispatch, useSelector } from 'lib/redux/store';
import { logout } from 'lib/redux/reducers/authReducer';

export default function usePusherNotification() {
  const [isLoadingComplete, setLoadingComplete] = useState(false);
  const { isLoginned } = useSelector((state) => state.auth);
  useEffect(() => {
    const initActionOfTokenExpired = async () => {
      checkAuth()
        .then(({ data }) => {
          if (data.data) {
            setLoadingComplete(true);
          } else {
            dispatch(logout());
          }
        })
        .catch(() => {
          dispatch(logout());
        });
    };
    if (isLoginned) {
      initActionOfTokenExpired();
    } else {
      setLoadingComplete(true);
    }
    // eslint-disable-next-line
  }, []);

  return isLoadingComplete;
}
