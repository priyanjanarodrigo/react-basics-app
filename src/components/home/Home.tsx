import { type JSX } from "react";
import { Header } from "../1_introduction/Header";

export const Home: React.FC = (): JSX.Element => {
  return (
    <div>
      {/* Using the Header component to display a heading and an optional description on the Home page 
          Here we are passing the headingText and description as props to the Header component.*/}
      <Header
        headingText="Home"
        description="This application is for demonstrating the basic concepts of React."
      />
    </div>
  );
}
