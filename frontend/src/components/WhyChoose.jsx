import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

const features = [
  {
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    title: "Fast Development",
    desc: "We build fast and scalable applications using modern technologies.",
  },
  {
    img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    title: "Expert Team",
    desc: "Our team consists of experienced developers and designers.",
  },
  {
    img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
    title: "Secure Solutions",
    desc: "We follow best security practices to keep your data safe.",
  },
  {
    img: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2",
    title: "24/7 Support",
    desc: "We provide dedicated support whenever you need help.",
  },
];

function WhyChoose() {
  return (
    <Box sx={{ padding: { xs: 3, md: 6 } }}>
      
      <Box sx={{ textAlign: "center", mb: 5 }}>
        <Typography variant="h4" gutterBottom>
          Why We Choose
        </Typography>

        <Typography variant="body1" sx={{ color: "text.secondary", maxWidth: 700, mx: "auto" }}>
          We deliver high-quality digital products with a focus on performance,
          security, and user experience. Here’s why clients trust us.
        </Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          gap: 3,
          flexWrap: "wrap",         
          justifyContent: "center",
        }}
      >
        {features.map((item, index) => (
          <Box
            key={index}
            sx={{
              width: { xs: "100%", sm: "45%", md: "23%" }, 
              borderRadius: "16px",
              overflow: "hidden",
              boxShadow: 3,
              backgroundColor: "#fff",
              transition: "0.3s",
              "&:hover": {
                transform: "translateY(-6px)",
              },
            }}
          >
            <Box sx={{ height: 180, overflow: "hidden" }}>
              <img
                src={item.img}
                alt={item.title}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </Box>

            <Box sx={{ p: 2, textAlign: "center" }}>
              <Typography variant="h6" gutterBottom>
                {item.title}
              </Typography>

              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                {item.desc}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default WhyChoose;
