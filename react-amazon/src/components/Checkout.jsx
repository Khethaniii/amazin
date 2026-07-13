import { useState } from "react";

export default function Checkout({

  cart,

  setCart,

}) {

  const [name, setName] = useState("");

  const [address, setAddress] = useState("");

  const [delivery, setDelivery] = useState(
    "Standard Delivery - Free"
  );

  const [message, setMessage] = useState("");

  const placeOrder = () => {

    if (!name || !address) {

      alert("Please complete all fields.");

      return;

    }

    setMessage(

      `✅ Thank you ${name}!

Your order has been placed.

Delivery:

${delivery}`

    );

    setCart([]);

  };

  if (cart.length === 0 && message === "") return null;

  return (

<section className="checkout-section show">

<div className="checkout-card">

<h2>

Checkout

</h2>

<label>

Full Name

</label>

<input

value={name}

onChange={(e)=>setName(e.target.value)}

/>

<label>

Shipping Address

</label>

<textarea

value={address}

onChange={(e)=>setAddress(e.target.value)}

/>

<label>

Delivery Option

</label>

<select

value={delivery}

onChange={(e)=>setDelivery(e.target.value)}

>

<option>

Standard Delivery - Free

</option>

<option>

Express Delivery - R79.99

</option>

</select>

<button

className="primary-btn"

onClick={placeOrder}

>

Place Order

</button>

{message && (

<div className="confirmation">

{message}

</div>

)}

</div>

</section>

  );

}