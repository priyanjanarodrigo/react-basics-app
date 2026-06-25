import { useState, type JSX, useRef, useLayoutEffect } from "react";

/*
 ==============================================================================================================================================
 useLayoutEffect React Hook
 ==============================================================================================================================================
    
  useLayoutEffect is a React hook that is similar to useEffect, but it fires synchronously after all DOM mutations. It is used to perform side 
  effects that need to read or modify the DOM before the browser has a chance to paint the screen.  
  
  Note: The useLayoutEffect hook is similar to useEffect, but it fires synchronously after all DOM mutations.

  This means that the browser will not paint the screen until the useLayoutEffect callback has finished executing.

  The main difference between useEffect and useLayoutEffect is that useEffect is asynchronous and does not block the browser from painting the 
  screen, while useLayoutEffect is synchronous and can block the browser from painting the screen. 

  useLayoutEffect is useful for cases where you need to measure the layout of the DOM or perform animations that depend on the layout.
  
  Performance Considerations: useLayoutEffect can block the browser from painting the screen, which can lead to jank and poor performance 
  if used excessively.
*/
export const UseLayoutEffect: React.FC = (): JSX.Element => {

    const [show, setShow] = useState<boolean>(false);
    const popUpRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);

    /* useLayoutEffect is used here to update the position of the pop-up when the show state changes. It calculates the bottom position of 
       the button and sets the top position of the pop-up accordingly. 
    
       if we used useEffect instead of useLayoutEffect, the pop-up might be rendered in the wrong position for a brief moment before the 
       effect runs, which can cause a flicker or jump in the UI. By using useLayoutEffect, we ensure that the pop-up is positioned correctly 
       before the browser paints the screen, preventing any visual glitches.
       
       Because useLayoutEffect runs synchronously after all DOM mutations, it allows us to measure the layout of the button and set the position of
       the pop-up before the browser has a chance to paint the screen. This ensures that the pop-up is positioned correctly and prevents any 
       visual glitches or flickering.

       useEffect is asynchronous and does not block the browser from painting the screen, which can lead to a brief moment where the pop-up is 
       rendered in the wrong position before the effect runs. This can cause a flicker or jump in the UI, which can be jarring for users. By using 
       useLayoutEffect, we ensure that the pop-up is positioned correctly before the browser paints the screen, preventing any visual glitches.

        In summary, useLayoutEffect is used here to ensure that the pop-up is positioned correctly before the browser paints the screen, preventing
        any visual glitches or flickering that could occur if we used useEffect instead.
    */
    useLayoutEffect(() => {
        if (popUpRef.current == null || buttonRef.current == null) {
            return;
        }

        /* Get the bottom position of the button using getBoundingClientRect and set the top position of the pop-up accordingly. 
          Here we are measuring the position of the button in the viewport and using that to position the pop-up 50 pixels below it. (measuring the DOM)
        */
        const { bottom } = buttonRef.current.getBoundingClientRect();

        // Set the top position of the pop-up to be 50 pixels below the bottom of the button.
        popUpRef.current.style.top = `${bottom + 50}px`;
    }, [show]);

    return (
        <div>
            <h1>useLayoutEffect React Hook</h1>
            <hr />
            <button ref={buttonRef} onClick={() => setShow(prevShow => !prevShow)}>Click Here to Toggle PopUp</button>
            {show && <div ref={popUpRef} style={{ position: 'absolute' }}>Hello, I am a PopUp!</div>}
        </div>
    );
}
