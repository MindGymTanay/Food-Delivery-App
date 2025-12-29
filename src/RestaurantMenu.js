import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Shimmer from "./Shimmer";

const RestaurantMenu = () => {
  const { id } = useParams();
  const [resInfo, setResInfo] = useState(null);
  useEffect(() => {
    fetchMenu();
  }, [id]);

  const fetchMenu = async () => {
    try {
      const res = await fetch(`http://localhost:5000/restaurants/${id}`);

      const json = await res.json();
      setResInfo(json);
    } catch (err) {
      console.error(err);
    }
  };

  if (resInfo === null) return <Shimmer />;
  const { restaurantName, cuisineType, avgRating, costForTwo } = resInfo;

  return (
    <div className="menu">
      <h1>{restaurantName}</h1>
      <h2>{cuisineType}</h2>
      <h2>{avgRating}</h2>
      <h2>{costForTwo}</h2>
    </div>
  );
};
export default RestaurantMenu;
