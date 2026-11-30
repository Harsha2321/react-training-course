function OrderDetail({ OrderI }) {
    return (
        <div className="order-detail">
            <h2>Order Details</h2>

            {/* this is the prop destructuring  : so we dont have to use product. repeatedly for all...  */}

            <p>Order ID: # {OrderI.OrderID}</p>
            <p>Product: {OrderI.Product}</p>
            <p>Quantity: {OrderI.Quantity} nos</p>
            <p>Status: <strong>{OrderI.status}</strong></p>
        </div>
    );
}

export default OrderDetail;