import { useContext } from "react";
import { UserContext } from "./UserContext";

export default function Profile() {
  const info = useContext(UserContext);

  return (
    <>
      <h1>Name: {info.name}</h1>
      <User  />
    </>
  );
}

export function User(){
    const info = useContext(UserContext);
  return(
    <>
     <h2>Company: {info.company}</h2>
    <USerChild />
    </>
  )
}

export function USerChild (){
  return(
    <>Child</>
  )
}