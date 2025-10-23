import "./Favorite.scss";
import { useSelector } from "react-redux";
import ProductCard from "../../ui/productCard/ProductCard";

const Favorite = () => {
  const favorite = useSelector((s) => s.mainreducer.favorite);

  

  return (
    <div id="favorite">
      <div className="container">
        <h1>Избранное</h1>
        <div className="favorite">
          {favorite.length > 0 ? (
            favorite.map((el) => (
              <ProductCard el={el} key={el._id} />
            ))
          ) : (
            <p>Нет избранных товаров</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Favorite;
