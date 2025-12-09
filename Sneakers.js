
const items = {
    "item1":[
        "https://shopify-app-group-product.s3.amazonaws.com/1717396214759-RSL0536_1.jpg",
        "MEN",
        "Casual Sneaker",
        "$98.00"
    ],
    "item2":[
        "https://img.drz.lazcdn.com/static/bd/p/02537f1f18268d10c24f09be6adf9389.jpg_720x720q80.jpg",
        "MEN",
        "Lightweight",
        "$98.00"
    ],
    "item3":[
        "https://redtape.com/cdn/shop/files/RSL1073_1._bcd54810-97be-4448-ab60-5c07412084c9.jpg?v=1756809100",
        "MEN",
        "Lifestyle",
        "$98.00"
    ],
    "item4":[
        "https://cdn.shopify.com/s/files/1/0862/7834/0912/files/1x1_rbk_moonstone2.jpg?v=1756476528&width=500",
        "MEN",
        "Activewear",
        "$98.00"
    ],
    "item5":[
        "https://img.fruugo.com/product/6/21/1637943216_0340_0340.jpg",
        "MEN",
        "Canvas Shoes",
        "$98.00"
    ],
    "item6":[
        "https://upfrica-production.s3.eu-west-2.amazonaws.com/nxaxuuelv6a8lelo9cany2fufvdv",
        "MEN",
        "High Top",
        "$98.00"
    ],
    "item7":[
        "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_600,h_600/global/387544/02/dt01/fnd/IND/fmt/png/Slipstream-Leather-Sneakers",
        "MEN",
        "Slipstream",
        "$98.00"
    ],
    "item8":[
        "https://img.kwcdn.com/product/fancy/83b436e8-c5f0-43ed-aa54-99530f824151.jpg",
        "MEN",
        "Lightweight ",
        "$98.00"
    ],
    "item9":[
        "https://redtape.com/cdn/shop/files/RSL1103_1_e590f72b-95ba-4eb0-965c-1fad9502af29.jpg?v=1756808624&width=533",
        "MEN",
        "White Shoes",
        "$98.00"
    ]
    ,
    "item10":[
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRGxTVNm-Zt7xlv6A431HtZSdnFjesrLE9Vg&s",
        "MEN",
        "Low Sneakers",
        "$98.00"
    ],
    "item11":[
        "https://www.mystore.in/s/62ea2c599d1398fa16dbae0a/6657158370f7df002be5d000/white-sneaker-men-35464.jpg",
        "MEN",
        "Canvas Shoes",
        "$98.00"
    ],
    "item12":[
        "https://images.meesho.com/images/products/292821808/facxo_512.webp?width=512",
        "MEN",
        "Casual",
        "$98.00"
    ],
};

const cards = document.getElementById("rowCard");
const keys = Object.keys(items);

cards.innerHTML = ``;
for(let i = 0; i < keys.length; i ++)
    cards.innerHTML += `<div style="padding:10px" class=" col-xl-3 col-lg-4 col-md-6 col-sm-12 mt-1">
                    <div style="width: 308px; height:420px; border-radius:inherit; box-shadow: 0px 0px 2px gray;" class="card">
                        <div style="width: 100%; height:85%" class="card-img d-flex justify-content-center">
                            <img style="width: 100%;" src="${items[keys[i]][0]}" alt="">
                        </div>
                        <div class="tx_shoes card-body">
                            <p>${items[keys[i]][1]}</p>
                            <div class="price">
                                <h5 style="color: rgb(116, 118, 116);">${items[keys[i]][2]}</h5>
                                <div class="star ms-3">
                                    <i class="fa-solid fa-star" style="color: #5c5e60;"></i>
                                    <i class="fa-solid fa-star" style="color: #5c5e60;"></i>
                                    <i class="fa-solid fa-star" style="color: #5c5e60;"></i>
                                    <i class="fa-solid fa-star" style="color: #5c5e60;"></i>
                                    <i class="fa-solid fa-star" style="color: #5c5e60;"></i>
                                </div>
                            </div>
                            <h5>${items[keys[i]][3]}</h5>
                        </div>
                </div>`