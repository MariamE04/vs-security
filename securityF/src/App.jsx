import './App.css'
import { useState } from 'react';
import LogIn from './components/Login';
import LoggedIn from './components/LoggedIn';
import facade from './apiFacade';

function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  const login = (user, pass) => {
   facade.login(user,pass)
  .then(() => setLoggedIn(true))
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
        </div>)}
    </div>
  )
}

export default App
