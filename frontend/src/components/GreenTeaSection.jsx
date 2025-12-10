import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

function GreenTeaSection() {
  return (
    <Box
      sx={{
        maxWidth: "1500px",
        margin: "auto",
        mt: 6,
        mb: 6,
        p: 4,
        display: "flex",
        gap: 4,
        alignItems: "center",
        borderRadius: "20px",
        boxShadow: 4,
        flexWrap: "wrap", 
        backgroundColor: "#fff",
      }}
    >

      <Box
        sx={{
            flex: 1,
            minWidth: "260px",
        }}
      >
        <Typography variant="h4" gutterBottom>
          Green Tea
        </Typography>

        <Typography variant="body1" sx={{ color: "text.secondary", mb: 2 }}>
          Green tea is one of the healthiest drinks on the planet. It is loaded
          with antioxidants that have many benefits for your body and mind.
        </Typography>

        <Typography variant="body2" sx={{ color: "text.secondary", mb: 3 }}>
          Regular consumption of green tea helps improve brain function, fat
          loss, and reduces the risk of chronic diseases.
        </Typography>

        <Button variant="contained" color="success">
          Explore More
        </Button>
      </Box>
        <Box
          sx={{
            flex: 1,
            minWidth: "260px",
            height: "280px",
            borderRadius: "16px",
            overflow: "hidden",
          }}
        >
          <img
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

export default GreenTeaSection;
