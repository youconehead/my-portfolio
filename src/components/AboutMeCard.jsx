import Noob from "../assets/noob.jpg";
function AboutMeCard(){
    const title ="About Me";
    const description = "I like games";
    const image = Noob;
    return(
        <div className="card">
            <h3>{title}</h3>
            <p>{description}</p>
            <img src={image} />
        </div>

    );
}

export default AboutMeCard;