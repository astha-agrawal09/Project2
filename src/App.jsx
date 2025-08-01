// Import area
import { useState } from 'react';
import './App.css'


//import { NamedImport } from 'some lib/some loc'
import { Button, TextField } from '@mui/material';

//Function defination area
function App() {

  //2.1 Hook / State Variable
  const [payload, setPayload] = useState({
    "data": {
      "fname": "",
      "lname": ""
    }
  });

  //2.2 Function Defination

  let handleChange = (e) => {
    console.log(e.target.name)
    console.log(e.target.value)
    console.log('before setPayload',payload);
    setPayload({
      ...payload,
       "data": {
            ...payload.data,
            [e.target.name]: e.target.value
            }
    });
     console.log('after setPayload',payload);
  }
  //2.3 Return Statement

  return (
    <>
      <TextField
        name="fname"
        label="First Name"
        variant="outlined"
        onChange={handleChange}

      />
      <TextField
        name="lname"
        label="Last Name"
        variant="outlined"
        onChange={handleChange}

      />
      <Button variant="contained">Submit</Button>
    </>
  )
}


// Export area
export default App;
