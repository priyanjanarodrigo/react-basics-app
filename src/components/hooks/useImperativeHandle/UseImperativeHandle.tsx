import { useRef, useState, type JSX } from 'react';
import { ConfirmationModel } from './ConfirmationModel';
import { CustomInput } from './CustomInput';

/*
 ==============================================================================================================================================
 useImperativeHandle React Hook
 ==============================================================================================================================================

  The useImperativeHandle hook is used to customize the instance value that is exposed when using ref in a parent component.
  It should be used with forwardRef to allow the parent component to access the imperative methods defined in the child component.
*/
export const UseImperativeHandle: React.FC = (): JSX.Element => {

    // CustomInput related code ----------------------------------------------------------------------------------------------------------------

    const [value, setValue] = useState<string>('');
    const inputRef = useRef<{
        showAlert: () => void;
        focus: () => void;
    }>(null);

    // modelRef related code -------------------------------------------------------------------------------------------------------------------

    const [isOpen, setIsOpen] = useState<boolean>(false);

    /* modelRef is a ref object that allows the parent component to access the imperative methods
       defined in the ConfirmationModel component.

       The useRef hook is used to create a mutable ref object that persists for the lifetime of the component. */
    const modelRef = useRef<{
        focusClose: () => void;
        focusYes: () => void;
        focusNo: () => void;
    }>(null);

    return (
        <div>
            <h1>useImperativeHandle React Hook</h1>
            <hr />
            <div>
                <h2>Custom Input Ref</h2>
                <CustomInput
                    ref={inputRef}
                    value={value}
                    onChange={(e) => setValue(e.target.value)} />
                <br />
                <button onClick={() => inputRef.current?.focus()}>Focus</button>
                <button onClick={() => inputRef.current?.showAlert()}>Show Alert</button>
            </div>
            <hr />
            <div>
                <h2>Confirmation Modal Ref</h2>
                <button onClick={() => setIsOpen(true)}>Open</button>

                {/* The buttons below demonstrate how to use the imperative methods exposed by the ConfirmationModel component.
                   When clicked, they will programmatically focus the "Close", "Yes", and "No" buttons in the modal. */}
                <button onClick={() => modelRef.current?.focusClose()}>Focus Close</button>
                <button onClick={() => modelRef.current?.focusYes()}>Focus Yes</button>
                <button onClick={() => modelRef.current?.focusNo()}>Focus No</button>
            </div>
            <div>
                <ConfirmationModel
                    /* Passing the ref object to the ConfirmationModel component allows the parent component to access the imperative 
                       methods defined in the child component. */
                    ref={modelRef}
                    isOpen={isOpen}
                    onClose={() => setIsOpen(false)}
                />
            </div>
        </div>
    );
}
