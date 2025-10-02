import React from "react";
import styles from "./Card.module.css";

const Card = ({ 
  children, 
  variant = "default", 
  className = "", 
  hover = false,
  ...props 
}) => {
  const cardClass = `${styles.card} ${styles[variant]} ${hover ? styles.hover : ""} ${className}`;
  
  return (
    <div className={cardClass} {...props}>
      {children}
    </div>
  );
};

export default Card;
