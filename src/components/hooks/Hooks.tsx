import { Outlet, useNavigate } from "react-router-dom";
import type { JSX } from "react/jsx-runtime";

export const Hooks: React.FC = (): JSX.Element => {

    const navigate = useNavigate();

    return (
        <div>
            <h1>React Hooks</h1>
            <hr />
            <div>
                <button className='btn-navigate' onClick={() => navigate('/hooks/use-state')}>useState</button>
                <button className='btn-navigate' onClick={() => navigate('/hooks/use-effect')}>useEffect</button>
                <button className='btn-navigate' onClick={() => navigate('/hooks/use-memo')}>useMemo</button>
                <button className='btn-navigate' onClick={() => navigate('/hooks/use-ref')}>useRef</button>
                <button className='btn-navigate' onClick={() => navigate('/hooks/use-context')}>useContext (Context API)</button>
                <button className='btn-navigate' onClick={() => navigate('/hooks/use-reducer')}>useReducer</button>
                <button className='btn-navigate' onClick={() => navigate('/hooks/use-callback')}>useCallback</button>
                <button className='btn-navigate' onClick={() => navigate('/hooks/custom-hooks')}>Custom Hooks</button>
                <button className='btn-navigate' onClick={() => navigate('/hooks/use-layout-effect')}>useLayoutEffect</button>
                <button className='btn-navigate' onClick={() => navigate('/hooks/use-transition')}>useTransition</button>
                <button className='btn-navigate' onClick={() => navigate('/hooks/use-deferred-value')}>useDeferredValue</button>
                <button className='btn-navigate' onClick={() => navigate('/hooks/use-imperative-handle')}>useImperativeHandle</button>
                <button className='btn-navigate' onClick={() => navigate('/hooks/use-debug-value')}>useDebugValue</button>
                <button className='btn-navigate' onClick={() => navigate('/hooks/use-id')}>useId</button>
                <button className='btn-navigate' onClick={() => navigate('/hooks/use-effect-event')}>useEffectEvent</button>
                <button className='btn-navigate' onClick={() => navigate('/hooks/use')}>use</button>
            </div>
            <hr />
            <div>
                <Outlet />
            </div>
        </div>
    );
}
