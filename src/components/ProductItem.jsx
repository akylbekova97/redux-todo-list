import "./ProductItem.css"
function ProductItem (props) {
    // console.log(props);
    
    return (
    <li>
        <span>Name of the product: <label>{props.title}</label>. </span>
        <span>Prise of the rpoduct: <label> {props.prise}</label>.</span>
    </li>
    )
}

export default ProductItem