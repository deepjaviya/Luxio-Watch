import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import store from './redux/store.jsx';
import RootWrapper from './RootWrapper.jsx'; // 👈 you’ll create this next

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <RootWrapper />
    </Provider>
  </StrictMode>
);
