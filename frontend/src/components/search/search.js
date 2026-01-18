import React from "react"
import styles from "./search.module.scss"
import { FaSearch } from "react-icons/fa";


const Search = ({value, onChange}) => {
    return (
        <div className={styles.search}>
            <FaSearch size={18} className={styles.icon}/>
            <input type="text" placeholder='Search product' value={value} onChange={onChange}/>
        </div>
    )
}

export default Search