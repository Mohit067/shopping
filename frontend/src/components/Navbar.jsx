import { useState } from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import { Link } from "react-router-dom";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import HomeIcon from '@mui/icons-material/Home';

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <AppBar position="fixed">
        <Toolbar>
          <IconButton color="inherit" onClick={() => setOpen(true)}>
            <MenuIcon />
          </IconButton>

          <Box sx={{ flexGrow: 1, textAlign: "center" }}>
            <Typography variant="h6">MyApp</Typography>
          </Box>

          <Box>
            <Button color="inherit" component={Link} to="/home">
              Home
            </Button>
            <Button color="inherit" component={Link} to="/login">
              Login
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer anchor="left" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 250, padding: 2 }}>
          <Button
            fullWidth
            component={Link}
            to="/"
            onClick={() => setOpen(false)}
          >
            Home
          </Button>

          <Button
            fullWidth
            component={Link}
            to="/web"
            onClick={() => setOpen(false)}
          >
            Web Dev
          </Button>

          <Button
            fullWidth
            component={Link}
            to="/app"
            onClick={() => setOpen(false)}
          >
            App Dev
          </Button>

          <Button
            fullWidth
            component={Link}
            to="/seo"
            onClick={() => setOpen(false)}
          >
            SEO
          </Button>
        </Box>
      </Drawer>
    </>
  );
}

export default Navbar;
