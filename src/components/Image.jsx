import product from '../product';

const Image = () => {
  return <img src={product.imageUrl} alt={product.name} className="card-img-top" style={{ height: '250px', objectFit: 'cover' }} />;
};

export default Image;
