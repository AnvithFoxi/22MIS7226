import { AppBar, Toolbar, Button } from "@mui/material";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <AppBar position="static">
      <Toolbar>
        <Button color="inherit" component={Link} to="/">All</Button>
        <Button color="inherit" component={Link} to="/priority">Priority</Button>
      </Toolbar>
    </AppBar>
  );
}