import { type JSX } from "react";
import { EmailForm } from "./EmailForm";


export const UseId: React.FC = (): JSX.Element => {

    return (
        <div>
            <h1>useId React Hook</h1>
            <hr />
            <div>
                {/* First occurrence of the EmailForm component */}
                <EmailForm />
            </div>
            <div>
                <p>
                    This is some example text. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et
                    dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </p>
            </div>
            <div>
                {/* Second occurrence of the EmailForm component */}
                <EmailForm />
            </div>
        </div>
    )
}