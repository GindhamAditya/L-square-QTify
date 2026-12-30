import styles from "./Section.module.css";
import axios from "axios";
import {Button} from "@mui/material";
import { useEffect, useState } from "react";
import Card from "../Card/Card.jsx";



function Section(){

    const [albums, setAlbums] = useState([]);
useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("https://qtify-backend.labs.crio.do/albums/top");
        setAlbums(response.data);

      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

    return(
        <div className={styles.section}>
            <div className={styles.sectionHeader}>
                <h1 className={styles.sectionTitle}>Top Albums</h1>
                <Button  className={styles.collapseButton}>Collapse</Button>
            </div>

            <div className={styles.sectionGrid}>
                {albums.map((album)=>{
                    return(
                    <Card 
                    key={album.id}
                    image={album.image}
                    follows={album.follows}
                    title={album.title}
                    />
                    );
                    
})}
            </div>
        </div>
    )
}

export default Section;