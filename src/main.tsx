import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Home } from './components/home/Home.tsx'
import { UseState } from './components/hooks/useState/UseState.tsx'
import { NotFound } from './components/not_found/NotFound.tsx'
import { UseEffect } from './components/hooks/useEffect/UseEffect.tsx'
import { UseMemo } from './components/hooks/useMemo/UseMemo.tsx'
import { UseRef } from './components/hooks/useRef/UseRef.tsx'

import App from './App.tsx'

import './index.css'
import { UseReducer } from './components/hooks/useReducer/UseReducer.tsx'
import { ContextApi } from './components/hooks/useContext/ContextApi.tsx'
import { UseCallback } from './components/hooks/useCallback/UseCallback.tsx'
import { CustomHooks } from './components/hooks/customHooks/CustomHooks.tsx'
import { UseLayoutEffect } from './components/hooks/useLayoutEffect/UseLayoutEffect.tsx'
import { UseTransition } from './components/hooks/useTransition/UseTransition.tsx'
import { UseDeferredValue } from './components/hooks/useDeferredValue/UseDeferredValue.tsx'
import { Hooks } from './components/hooks/Hooks.tsx'
import { UseImperativeHandle } from './components/hooks/useImperativeHandle/UseImperativeHandle.tsx'
import { UseDebugValue } from './components/hooks/useDebugValue/UseDebugValue.tsx'
import { UseId } from './components/hooks/useId/UseId.tsx'
import { UseEffectEvent } from './components/hooks/useEffectEvent/UseEffectEvent.tsx'
import { Use } from './components/hooks/use/Use.tsx'


/*
  Main entry point of the application. This file is responsible for rendering the App component and setting up the routing for 
  the application using react-router-dom.

  The BrowserRouter component from react-router-dom is used to wrap the entire application to enable routing functionality. 
  The Routes component is used to define a set of routes in the application, and the Route component is used to define individual 
  routes with their corresponding components.

  The Outlet component in App.tsx will render the matched child route components based on the current URL.
*/
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* 
      BrowserRouter, Routes, and Route components from react-router-dom
      ---------------------------------------------------------------------------------------------------------------------------------

      The BrowserRouter component is a router implementation that uses the HTML5 history API to keep the UI in sync with the URL. 
      It should wrap around the entire application to enable routing functionality.

      The Routes component is used to define a set of routes in the application. It should be placed inside the BrowserRouter component.

      The Route component is used to define a single route in the application. It takes a path prop that specifies the URL path for 
      the route, and an element prop that specifies the component to render when the route is matched.

      In this code, the BrowserRouter component wraps around the entire application, and the Routes component defines a set of routes
      for the application.
      
      The first Route component defines the root path ("/") and renders the App component. The App component contains an Outlet component, 
      which will render the matched child route components based on the current URL.
      
      The nested Route components define additional routes for the application, such as the "hooks" route and its child routes 
      for different React hooks. 
      
      The last Route component defines a catch-all route ("*") that renders the NotFound component for any unmatched routes.
    */}
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<Home />} />

          <Route path="hooks" element={<Hooks />}>
            <Route index element={<UseState />} />
            <Route path="use-state" element={<UseState />} />
            <Route path="use-effect" element={<UseEffect />} />
            <Route path="use-memo" element={<UseMemo />} />
            <Route path="use-ref" element={<UseRef />} />
            <Route path="use-context" element={<ContextApi />} />
            <Route path="use-reducer" element={<UseReducer />} />
            <Route path="use-callback" element={<UseCallback />} />
            <Route path="custom-hooks" element={<CustomHooks />} />
            <Route path="use-layout-effect" element={<UseLayoutEffect />} />
            <Route path="use-transition" element={<UseTransition />} />
            <Route path="use-deferred-value" element={<UseDeferredValue />} />
            <Route path="use-imperative-handle" element={<UseImperativeHandle />} />
            <Route path="use-debug-value" element={<UseDebugValue />} />
            <Route path="use-id" element={<UseId />} />
            <Route path="use-effect-event" element={<UseEffectEvent />} />
            <Route path="use" element={<Use />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
)
