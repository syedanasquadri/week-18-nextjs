import Image from "next/image";

export default function Home(){
  return(
  <>
    <Button>Sign Up</Button>
    <Button>Sign IN</Button>
  </>
  )
}

function Button({children}){
  return <button>{children}</button>
}