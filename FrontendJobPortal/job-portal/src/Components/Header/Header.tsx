import { IconAnchor } from '@tabler/icons-react';
import { Button, Burger, Drawer } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import NavLinks from './NavLinks';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import ProfileMenu from './ProfileMenu';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { setProfile } from '@/Slices/ProfileSlice';
import { getProfile } from '@/Services/ProfileService';
import NotiMenu from './NotiMenu';
import { jwtDecode } from 'jwt-decode';
import { setUser } from '@/Slices/UserSlice';
import { SetupResponseInterceptor } from '@/Interceptor/AxiosInterceptor';

const Header = () => {
  const dispatch = useDispatch();
  const token = useSelector((state: any) => state.jwt);
  const location = useLocation();
  const user = useSelector((state: any) => state.user);
  const navigate = useNavigate();
  const [opened, { toggle, close }] = useDisclosure(false);

  useEffect(() => {
    SetupResponseInterceptor(navigate);
  }, [navigate]);

  useEffect(() => {
    if (token) {
      const decoded: any = jwtDecode(token);
      dispatch(setUser({ ...decoded, email: decoded.sub }));
    }
  }, [token]);

  useEffect(() => {
    if (token && user?.profileId && location.pathname !== "/login" && location.pathname !== "/signup") {
      getProfile(user.profileId)
        .then((res: any) => {
          dispatch(setProfile(res));
        })
        .catch((error: any) => {
          console.log(error);
        });
    }
  }, [token, user, location.pathname]);

  return location.pathname !== "/signup" && location.pathname !== "/login" ? (
    <>
      <div className="w-full bg-mine-shaft-950 h-20 text-white px-4 sm:px-6 flex justify-between items-center font-['poppins']">
        <div className="flex gap-2 items-center text-amber-400">
          <IconAnchor className="h-7 w-7 sm:h-8 sm:w-8" stroke={2.5} />
          <Link to="/" className="text-2xl sm:text-3xl font-semibold text-amber-400 hover:text-amber-300">
            JobHook
          </Link>
        </div>

        <div className="hidden lg:flex h-full items-center">
          <NavLinks />
        </div>

        <div className="flex gap-2 sm:gap-5 items-center shrink-0">
          {user ? (
            <ProfileMenu />
          ) : (
            <Link to="/login">
              <Button variant="subtle" color="brightSun.4">Login</Button>
            </Link>
          )}

          {user ? <NotiMenu /> : null}

          <Burger
            opened={opened}
            onClick={toggle}
            className="lg:hidden text-amber-400"
            color="#fbbf24"
            size="sm"
            aria-label="Toggle navigation"
          />
        </div>
      </div>

      <Drawer
        opened={opened}
        onClose={close}
        size="xs"
        title={
          <div className="flex gap-2 items-center text-amber-400">
            <IconAnchor className="h-6 w-6" stroke={2.5} />
            <div className="text-xl font-semibold">JobHook</div>
          </div>
        }
        styles={{
          content: { backgroundColor: '#1a1a1a', color: '#ffffff' },
          header: { backgroundColor: '#1a1a1a', color: '#ffffff' },
        }}
        className="lg:hidden"
      >
        <div className="py-4">
          <NavLinks onLinkClick={close} isMobile={true} />
        </div>
      </Drawer>
    </>
  ) : null;
};

export default Header;
