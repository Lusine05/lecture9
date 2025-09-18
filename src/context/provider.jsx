import { useEffect, useState } from "react";
import { UserContext } from "./user-context";
import axios from "axios";

export const DataProvider = ({ children }) => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:4002/users")
      .then(res => setUsers(res.data))
      .catch(err => console.error("GET error:", err));
  }, []);

  const handleAdd = (data) => {
    let salary;
    if (data.level === "junior") salary = 500;
    else if (data.level === "middle") salary = 800;
    else if (data.level === "senior") salary = 1000;
    else salary = 200;

    axios
      .post("http://localhost:4002/users", { ...data, salary })
      .then(resp => setUsers([...users, resp.data])) 
      .catch(err => console.error("POST err", err));
  };

  const handleDelete = (id) => {
    axios
      .delete(`http://localhost:4002/users/${id}`)
      .then(() => {
        setUsers(users.filter(user => user.id !== id));
      })
      .catch(err => console.error("DELETE error:", err));
  };

  const handleSalaryChange = (id, newSalary) => {
    axios
      .patch(`http://localhost:4002/users/${id}`, { salary: newSalary })
      .then(() => {
        setUsers(users.map(user =>
          user.id === id ? { ...user, salary: newSalary } : user
        ));
      })
      .catch(err => console.error("PATCH error:", err));
  };

  return (
    <UserContext.Provider
      value={{
        users,
        onAdd: handleAdd,
        onDelete: handleDelete,
        onSalaryChange: handleSalaryChange
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
