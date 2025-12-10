import { useRef, useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

function Photos({ heading, subHeading }) {
    const slideRef = useRef(null);
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch("https://fakestoreapi.com/products")
            .then((res) => res.json())
            .then((data) => setProducts(data));
    }, []);

    const scrollLeft = () => {
        slideRef.current.scrollBy({ left: -300, behavior: "smooth" });
    };

    const scrollRight = () => {
        slideRef.current.scrollBy({ left: 300, behavior: "smooth" });
    };

    return (
        <Box sx={{ position: "relative", padding: 4, m: 3, gap: 4 }}>
            <Box sx={{ textAlign: "left", mb: 6 }}>
                <Typography variant="h3">{heading}</Typography>
                <Typography sx={{ mt: 1 }} variant="h6" color="text.secondary">
                    {subHeading}
                </Typography>
            </Box>

            <IconButton onClick={scrollLeft} sx={{ position: "absolute", left: 10, top: "55%", zIndex: 10 }}>
                <ArrowBackIosNewIcon />
            </IconButton>

            <IconButton onClick={scrollRight} sx={{ position: "absolute", right: 10, top: "55%", zIndex: 10 }}>
                <ArrowForwardIosIcon />
            </IconButton>

            <Box ref={slideRef} sx={{ display: "flex", gap: 2, overflowX: "hidden" }}>
                {products.map((item) => (
                    <Box
                        key={item.id}
                        sx={{
                            minWidth: { xs: "220px", sm: "260px", md: "300px" },
                            height: "270px",
                            borderRadius: "12px",
                            overflow: "hidden",
                            boxShadow: 3,
                            p: 1,
                        }}
                    >
                        <img
                            src={item.image}
                            alt={item.title}
                            style={{ width: "100%", height: "150px", objectFit: "contain" }}
                        />
                        <Typography variant="body2" mt={1} noWrap>
                            {item.title}
                        </Typography>
                        <Typography variant="subtitle2" color="green">
                            ₹ {item.price}
                        </Typography>
                    </Box>
                ))}
            </Box>
        </Box>
    );
}

export default Photos;
