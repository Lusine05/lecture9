import { AddUser } from "./components/add-user";
import { DataProvider } from "./context/provider";
import { UserList } from "./components/user-list"; 

export default function App(){
  
  return<>
     <div className= "row container">
      <DataProvider>
        <UserList/>
        <AddUser/>
      </DataProvider>
     </div>
   </>
}
