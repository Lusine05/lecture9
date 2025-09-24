import { useForm } from "react-hook-form"
import axios from "axios"
import { useNavigate } from "react-router-dom"

export const AddUser = () => {
  const { register, handleSubmit, formState: { errors } } = useForm()
  const navigate = useNavigate()

  const onSubmit = async (data) => {
    try {
      await axios.post("http://localhost:4002/users", data)
      navigate("/") 
    } catch (error) {
      console.error("Failed to add user:", error)
    }
  }

  return (
    <div>
      <h2>Add New User</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label>Name</label><br />
          <input{...register("name", { required: "Name is required" })}
              placeholder="Enter name"
          />
          {errors.name && <p style={{ color: "red" }}>{errors.name.message}</p>}
        </div>

        <div>
          <label>Age</label><br />
          <input
            type="number"
            {...register("age", {required: "Age is required", min: { value: 1, message: "Age must be positive" }})}
            placeholder="Enter age"
          />
          {errors.age && <p style={{ color: "red" }}>{errors.age.message}</p>}
        </div>

        <button type="submit">Add User</button>
      </form>
    </div>
  )
}
