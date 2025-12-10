import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

function AboutSection() {
  return (
    <Box
      sx={{
        padding: 6,
        display: "flex",
        alignItems: "center",
        gap: 4,
        flexWrap: "wrap",   
      }}
    >
      <Box
        sx={{
          flex: 1,
          minWidth: "280px",
        }}
      >
        <Typography variant="h4" gutterBottom>
          About Us
        </Typography>

        <Typography variant="body1" sx={{ color: "text.secondary", mb: 2 }}>
          We are a creative tech company focused on building modern web and
          mobile applications. Our mission is to deliver high-quality digital
          solutions that help businesses grow faster in the digital world.
        </Typography>

        <Typography variant="body2" sx={{ color: "text.secondary", mb: 3 }}>
          We work with the latest technologies like React, Node.js, MongoDB,
          and cloud platforms to ensure scalable and secure products.
        </Typography>

        <Button variant="contained">
          Explore More
        </Button>
      </Box>

      <Box
        sx={{
          flex: 1,
          minWidth: "280px",
          height: "300px",
          borderRadius: "16px",
          overflow: "hidden",
          boxShadow: 3,
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
          alt="about"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </Box>
    </Box>
  );
}

export default AboutSection;
