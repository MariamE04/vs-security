import './App.css'
import { useState } from 'react';
import LogIn from './components/Login';
import LoggedIn from './components/LoggedIn';
import facade from './apiFacade';

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [roles, setUserRoles] = useState('');
  const [username, setSetuserName] = useState('');

  const login = (user, pass) => {
   facade.login(user,pass)
  .then(() => setLoggedIn(true))

  const [username, roles] =facade.getUserNameAndRoles();

  setUserRoles(roles);
  setSetuserName(username);
}

  const logout = () => {
    facade.logout;
    setLoggedIn(false);
  } 

  return (
    <div>
      {!loggedIn ? (<LogIn login={login} />) :
        (<div>
          <LoggedIn loggedIn={loggedIn} />
          <button onClick={logout}>Logout</button>
          <h2>Username: {username}</h2>
          <p>{roles}</p>
        </div>)}
    </div>
  )
}

export default App
