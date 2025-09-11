import { TextField, Grid,Button } from "@mui/material";

import loginImage from "../../../assets/images/loginImage.jpeg";
import Heading from "../../../components/Heading";
import { Link } from 'react-router-dom';

const Registration = () => {
  return (
    <>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 6 }} className="mt-1/2 transform -translate-0.5">
          <div>
            <div className='mx-auto text-center mt-20'>
              <Heading title={"Get started with easily register."} />
              <p>Free register and you can enjoy it.</p>
            </div>
            <div className="flex flex-col gap-4 w-2/4 mt-8 mx-auto">
              <TextField id="outlined-basic" label="Full Name" variant="outlined" />
              <TextField id="outlined-basic" label="Email" variant="outlined" />
              <TextField id="outlined-basic" label="Password" variant="outlined" />
              <Button variant="contained">Register</Button>
              <div>
                <p>Already have an account? <Link className="text-blue-600" to="/login">Login</Link></p>
              </div>
            </div>
          </div>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }} className="h-screen hidden md:block">
          <img
            className="w-full h-full object-cover"
            src={loginImage}
            alt="login photo"
          />
        </Grid>
      </Grid>
    </>
  );
};

export default Registration;
