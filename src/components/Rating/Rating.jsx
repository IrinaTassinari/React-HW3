import { useState } from "react";
import '../Rating/Rating.css'

function Rating(){
    const [ratingValue, setRatingValue] = useState(0);

    const ratingList = [
        "https://png.pngtree.com/png-vector/20250512/ourlarge/pngtree-red-angry-emoji-screaming-with-aggression-and-intensity-png-image_16187188.png",

        "https://emojiisland.com/cdn/shop/products/Sad_Face_Emoji_grande.png?v=1571606037",

        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQo2tKFhmL-6su2FfWi7x-RL7PQK6KkX6J9Uw&s",
        
        "https://png.pngtree.com/png-clipart/20241230/original/pngtree-playful-smiley-face-clipart-showcasing-a-happy-emoji-suitable-for-use-png-image_18320685.png"
       
  ]





    return(
        <div className="Rates">
            <h2>Rates:</h2>
            <img width="300px" src={ratingList[ratingValue]} alt={`Rating ${ratingValue}`} />
            <div className="btns">
                <button className="btn bad" onClick = {() => setRatingValue(0)}>Плохо</button>
                <button className="btn acceptable" onClick = {() => setRatingValue(1)}>Приемлемо</button>
                <button className="btn good" onClick = {() => setRatingValue(2)}>Хорошо</button>
                <button className="btn super" onClick = {() => setRatingValue(3)}>Отлично</button>
            </div>
        </div>
    )
}
export default Rating;