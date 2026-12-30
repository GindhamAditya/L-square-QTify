
import styles from "./Section.module.css";
import axios from "axios";
import { useEffect, useState } from "react";
import Card from "../Card/Card.jsx";
import Carousel from "../Carousel/Carousel.jsx";
import { Button, Tabs, Tab } from "@mui/material";

function Section({ title, endpoint, sectionType = "album" }) {
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState("all");
  const [isOpen, setIsOpen] = useState(false);

  const [albums, setAlbums] = useState([]);

  // Fetch albums or songs
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(endpoint);
        setAlbums(response.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [endpoint]);

  // Fetch genres
  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const response = await axios.get(
          "https://qtify-backend.labs.crio.do/genres"
        );

        setGenres(response.data.data);
      } catch (error) {
        console.error("Error fetching genres:", error);
      }
    };

    fetchGenres();
  }, []);

  const filteredAlbums =
  sectionType === "song" && selectedGenre !== "all"
    ? albums.filter(
        (song) => song.genre.key === selectedGenre
      )
    : albums;

  return (
    <div className={styles.section}>
      <div className={styles.sectionHeader}>
        <h1 className={styles.sectionTitle}>{title}</h1>

        {sectionType !== "song" && (
          <Button
            className={styles.collapseButton}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? "Collapse" : "Show all"}
          </Button>
        )}
      </div>

      {/* Genre Tabs - Only for Songs */}
      {sectionType === "song" && (
        <Tabs
         className={styles.genreTabs}
          value={selectedGenre}
          onChange={(event, newValue) => setSelectedGenre(newValue)}
        >
          <Tab label="All" value="all" />

          {genres.map((genre) => (
            <Tab
              key={genre.key}
              label={genre.label}
              value={genre.key}
            />
          ))}
        </Tabs>
      )}

      {/* Album Grid / Carousel */}
      {isOpen ? (
        <div className={styles.sectionGrid}>
          {albums.map((album) => (
            <Card
              key={album.id}
              image={album.image}
              follows={album.follows}
                likes={album.likes}
             title={album.title}
             type={sectionType}
            />
          ))}
        </div>
      ) : (
        <Carousel albums={filteredAlbums} type={sectionType} />
      )}
    </div>
  );
}

export default Section;
