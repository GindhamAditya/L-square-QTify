
import styles from "./Card.module.css";
import {
  Card as MuiCard,
  CardContent,
  Typography,
  Chip,
  CardMedia
} from "@mui/material";

function Card({ image, follows, likes, title, type = "album" }) {
  const count = type === "song" ? likes : follows;
  const countLabel = type === "song" ? "Likes" : "Follows";

  return (
    <div className={styles.cardWrapper}>
      <MuiCard className={styles.card}>
        <CardMedia
          className={styles.cardImage}
          component="img"
          image={image}
          alt={title}
        />

        <CardContent className={styles.cardContent}>
          <Chip
            className={styles.followChip}
            label={`${count} ${countLabel}`}
          />
        </CardContent>
      </MuiCard>

      <Typography className={styles.cardTitle}>
        {title}
      </Typography>
    </div>
  );
}

export default Card;
