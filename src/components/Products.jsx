
import ProductItem from './ProductItem.jsx';
import Card from './ui/Card.jsx'
import Button from './ui/Button.jsx';

const Products = ({products}) => {

    // const clickHandler = () => {alert('reeaaaact')}

    return  <Card>
        <h1>Some rpoducts</h1>
        <ul>
            <ProductItem title={products[0].title} prise={products[0].prise}/>
            <ProductItem title={products[1].title} prise={products[1].prise}/>
            <ProductItem title={products[2].title} prise={products[2].prise}/>
        </ul>
        <Button onClick= {() => {alert('Reeaact')}}>App</Button>
    </Card>
}

export default Products