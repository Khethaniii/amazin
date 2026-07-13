export default function Footer() {

  return (

<footer>

<section className="signin-panel">

<h2>

See personalised recommendations

</h2>

<button className="signin-btn">

Sign in

</button>

<p>

New customer?

<a href="#">

Start here.

</a>

</p>

</section>

<button

className="back-top"

onClick={()=>

window.scrollTo({

top:0,

behavior:"smooth"

})

}

>

Back to top

</button>

<section className="footer-links">

<div>

<h3>

Get to Know Us

</h3>

<a href="#">Careers</a>

<a href="#">Legal Notice</a>

<a href="#">Amazon.co.za</a>

</div>

<div>

<h3>

Make Money with Us

</h3>

<a href="#">Sell on Amazon</a>

<a href="#">Advertise Products</a>

<a href="#">Supply to Amazon</a>

</div>

<div>

<h3>

Payment Methods

</h3>

<a href="#">Payment Help</a>

</div>

<div>

<h3>

Customer Service

</h3>

<a href="#">Track Orders</a>

<a href="#">Returns</a>

<a href="#">Shipping</a>

<a href="#">Help Centre</a>

</div>

</section>

<section className="footer-bottom">

<div className="footer-logo">

amazon

</div>

<button className="country-btn">

🇿🇦 South Africa

</button>

</section>

</footer>

  );

}