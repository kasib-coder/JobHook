import '@mantine/carousel/styles.css';
import { createTheme, MantineProvider } from '@mantine/core';
import '@mantine/core/styles.css';
import '@mantine/dates/styles.css';
import '@mantine/tiptap/styles.css';

import { Notifications } from '@mantine/notifications';
import '@mantine/notifications/styles.css';

import { Provider } from 'react-redux';
import AppRoutes from './Pages/AppRoutes';
import Store from './Store';


function App() {

  const theme = createTheme({
    colors :{
       'brightSun': [  '#fffbeb','#fff3c6','#ffe588','#ffd149','#ffbd20',
        '#f99b07','#dd7302','#b74f06','#943d0c','#7a320d','#461802', ],

        'mineShaft': [ '#fafafa','#f5f5f5','#e6e6e6','#d6d6d6','#a5a5a5','#767676',
                     '#575757','#434343','#2d2d2d','#1a1a1a','#0a0a0a',]
    },
    fontFamily:"poppins , sans-serif",
    focusRing:"never",
    primaryColor:"brightSun",
    primaryShade:4
  })
  
  

  return (
    <Provider store={Store}>
    <MantineProvider defaultColorScheme='dark' theme={theme} >
<Notifications position="top-center" zIndex={1000} />
      <AppRoutes/>
    </MantineProvider>
    </Provider>
  );
}

export default App;
