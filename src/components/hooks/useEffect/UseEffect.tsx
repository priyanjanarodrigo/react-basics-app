import { useEffect, useState, type JSX } from "react";

export const UseEffect = (): JSX.Element => {

  /*
      useEffect React Hook
      ---------------------------------------------------------------------------------------------------------------------------------------------------
      useEffect is a React hook that allows you to perform side effects in functional components.
      It takes a function as an argument, which is executed after the component has rendered.
      The useEffect hook can be used for various purposes, such as fetching data, setting up subscriptions, or manually changing the DOM.

      The useEffect hook can also take a second argument, which is an array of dependencies. This array specifies when the effect should be re-run.
      If any of the dependencies change, the effect will be re-run. If the array is empty, the effect will only run once, after the initial render.

      It is important to note that the function passed to useEffect should not return anything other than a cleanup function.
      If you need to return a value from the effect, you should use a different hook, such as useMemo or useCallback.

      The best way to think about useEffect is that it allows you to synchronize your component with an external system. This could be an API, 
      a WebSocket, or even the browser's local storage.By using useEffect, you can ensure that your component stays up-to-date with the latest data and 
      state from these external systems, while also keeping your component's logic organized and easy to understand.

      Whenever we want a side efffect to occur in a functional component, whether it is a component mount or unmount, prop change, variable change, 
      state change or anything update, we can use the useEffect hook to perform that side effect. It is a powerful tool that allows us to manage and 
      control the behavior of our components in a more efficient and organized way.
  */

  // Using useEffect to log a message when the component is rendered for the first time -----------------------------------------------------------------
  useEffect(() => {
    /* The function passed to useEffect will be executed after the component has rendered. In this case, it will log a message to the console.
       Since the dependency array is empty, this effect will only run once, after the initial render of the component. */
    console.log('useEffect component is rendered')
  }, [])

  // Using useEffect to fetch data from an API when the resourceType state variable changes -------------------------------------------------------------

  /* resourceType is a state variable that holds the current type of resource to fetch (e.g., 'posts', 'users', 'comments').
     items is a state variable that holds the data fetched from the API based on the current resourceType. It is initialized as an empty array. */
  const [resourceType, setResourceType] = useState('posts');
  const [items, setItems] = useState([]);

  /* The function passed to useEffect will be executed after the component has rendered and whenever the resourceType state variable changes.
     In this case, it will fetch data from an API based on the current value of resourceType and log the response to the console. */
  useEffect(() => {
    console.log('resourceType changed. Fetching data for resource type:', resourceType);

    fetch(`https://jsonplaceholder.typicode.com/${resourceType}`)
      .then(response => response.json())
      .then(json => setItems(json))
      .catch(error => console.error('Error fetching data', error));

    return () => {
      /* The function returned from the useEffect callback is a cleanup function that will be executed before the effect is re-run or when the component is unmounted.
         In this case, it will log a message to the console indicating that the cleanup function has been executed. */
      console.log('return from resourceType change. Cleanup function executed');
    }
  }, [resourceType]);


  // Using useEffect to update the window width when the window is resized ------------------------------------------------------------------------------
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  const handleResize = (): void => {
    setWindowWidth(window.innerWidth);
  }

  /* The function passed to useEffect will be executed after the component has rendered and whenever the window is resized.In this case, 
     it will update the windowWidth state variable with the current width of the window. */
  useEffect(() => {
    // Add event listener to the window object to listen for resize events.
    window.addEventListener('resize', handleResize);

    // Cleanup function to remove the event listener when the component is unmounted
    return () => {
      window.removeEventListener('resize', handleResize);
    }
  }, []);


  return (
    <div>
      <h1>useEffect</h1>
      <hr />
      <div id="window-width-card">
        <h1>Window Width : {windowWidth}</h1>
      </div>

      <hr />
      <div id="buttons-card">
        <button onClick={() => setResourceType('posts')}>Posts</button>
        <button onClick={() => setResourceType('users')}>Users</button>
        <button onClick={() => setResourceType('comments')}>Comments</button>
      </div>

      <h1>{resourceType}</h1>
      {items.map((item, index) => <pre key={index}>{JSON.stringify(item)}</pre>)}
    </div>
  );
}
