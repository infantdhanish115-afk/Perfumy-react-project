
import one from "../assets/images/one.jpg"
import two from "../assets/images/two.jpg"
import three from "../assets/images/three.jpg"
function Product()
{
  return(
    <div className="products">
      <div className="box">
        <img src={one} alt="" />
        <p>Fogg Wood Extreme,Eau De Perfum, Long-lasting Perfume, 100ml</p>
      </div>

      <div className="box">
        <img src={two} alt="Villain" />
        <p>Fogg Wood Extreme,Eau De Perfum, Long-lasting Perfume, 100ml</p>
      </div>

      <div className="box">
        <img src={three} alt="Designer Club" />
        <p>Designer Club-Be Spoke by Perfume Lounge Men's Perfume | Perfum Long Lasting</p>
      </div>
    </div> 
  )
}

export default Product;


