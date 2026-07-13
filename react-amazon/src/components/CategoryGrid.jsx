function CategoryGrid() {
  const categories = [
    {
      title: "Tech Deals",
      image:
        "https://www.istore.co.za/media/catalog/product/cache/7cbfd4bf9761b066f119e95af17e67c5/c/l/cl_airpods_4_pdp_image_position_2__wwen.png",
    },
    {
      title: "Fashion",
      image:
        "https://di2ponv0v5otw.cloudfront.net/events/2025/01/22/6790b81ef44bb8ed4593b7be/m_6790b81ef44bb8ed4593b7bd.jpeg",
    },
    {
      title: "Home Essentials",
      image:
        "https://res.cloudinary.com/yuppiechef/image/upload/c_lpad,f_auto,h_640,q_auto,w_640/v1/contentdocs/61646/07c58fff-21bc-560a-aeb6-2d289074b2bb/1x10003kooduusensamoss",
    },
    {
      title: "Books",
      image:
        "https://miro.medium.com/v2/resize:fit:1200/1*bAR_NUW86Wv_xCd973ljAw.jpeg",
    },
  ];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
        gap: "20px",
        margin: "30px",
      }}
    >
      {categories.map((item, index) => (
        <div
          key={index}
          style={{
            background: "#fff",
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "20px",
            textAlign: "center",
          }}
        >
          <h2>{item.title}</h2>

          <img
            src={item.image}
            alt={item.title}
            style={{
              width: "100%",
              height: "180px",
              objectFit: "contain",
            }}
          />

          <p
            style={{
              color: "#007185",
              marginTop: "10px",
            }}
          >
            Shop Now
          </p>
        </div>
      ))}
    </div>
  );
}

export default CategoryGrid;