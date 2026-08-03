import { useRef, useImperativeHandle, type JSX, type Ref } from 'react';

import './ConfirmationModelStyles.scss';

/**
 * ConfirmationModelProps is an interface that defines the shape of the props object for the ConfirmationModel component.
 *
 * It contains three properties:
 * - isOpen: a boolean indicating whether the modal is open or closed.
 * - onClose: a function that will be called when the modal is closed.
 * - ref: an optional ref object to expose imperative methods to the parent component.
 */
interface ConfirmationModelProps {
    isOpen: boolean;
    onClose: () => void;
    ref?: Ref<{
        focusClose: () => void;
        focusYes: () => void;
        focusNo: () => void;
    }>;
}

/* 
==============================================================================================================================================
 IMPORTANT NOTE !!
 ==============================================================================================================================================
 In React 19, ref is passed as a regular prop — forwardRef is no longer needed 
 
 Before React 19, you would use forwardRef to pass a ref to a child component. In React 19, you can simply pass the ref as a regular prop.
 
 Before React 19 Example:
    export default React.forwardRef(ConfirmationModel);

 After React 19 Example:
    export const ConfirmationModel: React.FC<ConfirmationModelProps> = (
        { ref, isOpen, onClose }
    ): JSX.Element => {
        ...
    }    
*/

/**
 * ConfirmationModel is a React functional component that renders a confirmation modal with "Yes" and "No" buttons.
 * It uses the useImperativeHandle hook to expose imperative methods to the parent component, allowing the parent to programmatically
 * focus the "Close", "Yes", and "No" buttons in the modal.
 * 
 * @param props The props object containing the isOpen boolean, onClose function, and optional ref object.
 * @returns A JSX element representing the confirmation modal.
 */
export const ConfirmationModel: React.FC<ConfirmationModelProps> = ({ ref, isOpen, onClose }): JSX.Element => {

    const closeRef = useRef<HTMLButtonElement>(null);
    const yesRef = useRef<HTMLButtonElement>(null);
    const noRef = useRef<HTMLButtonElement>(null);

    /*
     useImperativeHandle is a React hook that allows you to customize the instance value that is exposed when using ref in a parent component.
     It should be used with forwardRef to allow the parent component to access the imperative methods defined in the child component.

     In this example, we are exposing three imperative methods to the parent component: focusClose, focusYes, and focusNo.
     These methods allow the parent component to programmatically focus the close, yes, and no buttons in the modal.

     The useImperativeHandle hook takes three arguments:

        1) ref: 
            The ref object that is passed from the parent component.
        
        2) createHandle: 
            A function that returns an object containing the imperative methods to expose.
        
        3) dependencies: 
            An array of dependencies that will trigger a re-creation of the handle when they change. In this case, we pass an empty array
            because we don't want to re-create the handle when any props or state change.

     By using useImperativeHandle, we can provide a clean and simple API for the parent component to interact with the modal,
     without exposing unnecessary implementation details or

    By exposing imperative methods to the parent component, we can allow the parent component to programmatically control the focus of the 
    buttons in the modal, without requiring the parent component to know about the internal implementation details of the modal.
       
        - focusClose: focuses the close button.
        - focusYes: focuses the yes button.
        - focusNo: focuses the no button.
    */
    useImperativeHandle(
        ref,
        () => {
            return {
                focusClose: () => { closeRef.current?.focus() },
                focusYes: () => { yesRef.current?.focus() },
                focusNo: () => { noRef.current?.focus() }
            }
        },
        []
    );

    return !isOpen
        ? <></>
        : (
            <div className="modal">
                <h1>Confirmation</h1>
                <button className="close-button" onClick={onClose} ref={closeRef}>X</button>
                <p>Are you sure you want to proceed?</p>
                <div className="button-panel">
                    <button className="confirm-button" ref={yesRef}>Yes</button>
                    <button className="cancel-button" ref={noRef}>No</button>
                </div>
            </div>
        )
};
