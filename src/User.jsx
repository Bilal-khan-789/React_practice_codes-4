import { useParams } from "react-router-dom"
function User() {
    console.log(useParams())
    const {id} = useParams()

  return (
    <div>
        <h2>User Profile For Id : {id}</h2>
    </div>
  )
}

export default User