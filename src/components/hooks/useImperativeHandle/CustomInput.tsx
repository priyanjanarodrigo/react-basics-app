import React, { useImperativeHandle, useRef, type JSX, type Ref } from 'react';

/**
 * CustomInputProps is an interface that defines the shape of the props object for the CustomInput component.
 * 
 * It contains three properties:
 * - ref: an optional ref object to expose imperative methods to the parent component.
 * - value: a string representing the value of the input field.
 * - onChange: a function that will be called when the input value changes.
 */
interface CustomInputProps {
    ref?: Ref<{
        showAlert: () => void;
        focus: () => void;
    }>;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

/**
 * CustomInput is a React functional component that renders an input field and exposes imperative methods to the parent component.
 * It uses the useImperativeHandle hook to expose two imperative methods: showAlert and focus.
 * 
 * @param props The props object containing the ref, value, and onChange function. 
 * @returns A JSX element representing the input field.
 */
export const CustomInput: React.FC<CustomInputProps> = ({ ref, value, onChange }): JSX.Element => {

    /* inputRef is a ref object that points to the input element. */
    const inputRef = useRef<HTMLInputElement>(null);

    /* useImperativeHandle hook is used to customize the instance value that is exposed to the parent component.
       It exposes two imperative methods: showAlert and focus. */
    useImperativeHandle(ref, () => ({
        showAlert: () => { alert(inputRef.current?.value); },
        focus: () => { inputRef.current?.focus() }
    }));

    return <input type="text" value={value} onChange={onChange} ref={inputRef} placeholder="Type something..." />;
}
