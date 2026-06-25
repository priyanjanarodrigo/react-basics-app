import type React from 'react'
import './App.scss'
import { useEffect, type JSX } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';

/*
  App Component
  ----------------------------------------------------------------------------------------------------------------------------------

  The App component serves as the main entry point of the application. It is responsible for rendering the navigation bar and the main 
  content area where different components will be displayed based on the route.
*/
const App: React.FC = (): JSX.Element => {
  useEffect(() => console.log('App component mounted'), []);

  /* 
    useNavigate Hook from react-router-dom
    --------------------------------------------------------------------------------------------------------------------------------

    The useNavigate hook from react-router-dom is used to programmatically navigate between different routes in the application. 
    It returns a function that can be called with a path to navigate to that path. In this case, it is used in the onClick handlers of 
    the buttons in the navigation bar to navigate to the corresponding routes when the buttons are clicked.
  */
  const navigate = useNavigate();

  return (
    <div className='app-wrapper'>
      <nav id='main-nav-bar'>
        <button className='btn-navigate' onClick={() => navigate('/')}>Home</button>
        <button className='btn-navigate' onClick={() => navigate('/use-state')}>useState</button>
        <button className='btn-navigate' onClick={() => navigate('/use-effect')}>useEffect</button>
        <button className='btn-navigate' onClick={() => navigate('/use-memo')}>useMemo</button>
        <button className='btn-navigate' onClick={() => navigate('/use-ref')}>useRef</button>
        <button className='btn-navigate' onClick={() => navigate('/use-context')}>useContext (Context API)</button>
        <button className='btn-navigate' onClick={() => navigate('/use-reducer')}>useReducer</button>
        <button className='btn-navigate' onClick={() => navigate('/use-callback')}>useCallback</button>
        <button className='btn-navigate' onClick={() => navigate('/custom-hooks')}>useLocalStorage (Custom Hooks)</button>
        <button className='btn-navigate' onClick={() => navigate('/use-layout-effect')}>useLayoutEffect</button>
        <button className='btn-navigate' onClick={() => navigate('/use-transition')}>useTransition</button>
      </nav>

      <main>
        {/* The Outlet component from react-router-dom is used to render the matched child route components within the main content area. 
            This allows for nested routing, where the App component can serve as a layout component that wraps around the specific content 
            of each route. */}
        <Outlet />
      </main>
    </div>
  );
}

export default App;

