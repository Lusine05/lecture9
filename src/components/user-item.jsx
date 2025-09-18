import { useContext } from "react";
import { UserContext } from "../context/user-context";

export const UserItem = ({ user }) => {
  const { onDelete, onSalaryUp, onSalaryDown } = useContext(UserContext);

  return (
    <div className="col-md-3 bg-warning m-2 p-2 rounded">
      <p><strong>{user.name}</strong></p>
      <p>Age: {user.age}</p>
      <p>Level: {user.level}</p>
      <p>Salary: {user.salary.toLocaleString()} AMD</p>

      <button onClick={() => onDelete(user.id)} 
      className="btn btn-dark btn-sm me-1"> 
      Delete
      </button>

      <button onClick={() => onSalaryUp(user.id)}
       className="btn btn-success btn-sm me-1"
      >Salary Up
      </button>

      <button
        onClick={() => onSalaryDown(user.id)}
        className="btn btn-danger btn-sm"
      >
        Salary Down
      </button>
    </div>
  );
};
