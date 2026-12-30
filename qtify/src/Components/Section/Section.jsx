import styles from "./Section.module.css";
import axios from "axios";
import {Button} from "@mui/material";
import { useEffect, useState } from "react";
import Card from "../Card/Card.jsx";
import Carousel from "../Carousel/Carousel.jsx";

function Section({title, endpoint}){
    const[isOpen, setIsOpen] = useState(false);

    const [albums, setAlbums] = useState([]);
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
  }, []);

    return(
        <div className={styles.section}>
            <div className={styles.sectionHeader}>
                <h1 className={styles.sectionTitle}>{title}</h1>
                <Button  className={styles.collapseButton} 
                onClick={()=> setIsOpen(!isOpen)} >
                    {isOpen? "Collapse" : "Show all"}
                    </Button>
            </div>

            {isOpen ? (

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
            ):(<Carousel albums={albums}/>)

        }
        </div>
    )
}

export default Section;