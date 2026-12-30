
import styles from "./Card.module.css";
import {
  Card as MuiCard,
  CardContent,
  Typography,
  Chip,
  CardMedia
} from "@mui/material";

function Card({ image, follows, title }) {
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
            label={`${follows} Follows`}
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
