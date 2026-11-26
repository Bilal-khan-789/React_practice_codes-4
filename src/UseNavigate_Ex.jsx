import { useNavigate } from "react-router-dom"

// useNavigate hook  helps to creat a link using JS and move to the second page

function UseNavigate_Ex() {

    const navigate = useNavigate()

    const goToContact = () => {
        navigate("/contact")
    }

    
  return (
    <div>
        <h1>This is a Example component of useNavigate</h1>
        <button onClick={goToContact}>Go to contact page</button>
    </div>
  )
}

export default UseNavigate_Ex