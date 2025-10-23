import "./ProductCard.scss";
import { addFavorite } from "../../../redux/CreateProductSlice";

import {
  FaBed,
  FaTableTennis,
  FaSpa,
  FaSwimmingPool,
  FaUser,
} from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";

const ProductCard = ({ el }) => {
  const dispatch = useDispatch();
  const favorite = useSelector((state) => state.mainreducer.favorite);

  const toggleFavorite = () => {
    const index = favorite.findIndex((item) => item._id === el._id);
    let updatedFavorite;

    if (index === -1) {
      updatedFavorite = [...favorite, el];
    } else {
      updatedFavorite = favorite.filter((item) => item._id !== el._id);
    }

    dispatch(addFavorite(updatedFavorite));
  };

  const isFavorite = favorite.some((item) => item._id === el._id);

  return (
    <div className="card">
      <div className="card__image">
        <img src={el.image} alt="Домик" />
        <div className="card__capacity">
          <FaUser /> до {el.people}
        </div>
        <button onClick={ toggleFavorite} className="card__like">
          <span>{isFavorite ? "❤️" : "♡"}</span>
        </button>
      </div>

      <div className="card__content">
        <h2 className="card__title">{el.title}</h2>

        <ul className="card__features">
          <li>
            <FaBed /> 5 спальных мест
          </li>
          <li>
            <FaTableTennis /> Настольный теннис
          </li>
          <li>
            <FaSpa /> Баня
          </li>
          <li>
            <FaSwimmingPool /> Бассейн
          </li>
        </ul>

        <div className="card__footer">
          <span className="card__price">
            от <strong>{el.price}₽</strong> / сутки
          </span>
          <a href="#" className="card__link">
            Подробнее
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
