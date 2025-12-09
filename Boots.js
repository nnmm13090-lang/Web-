
const items = {
    "item1":[
        "https://m.media-amazon.com/images/I/51c5hgxNFBL._AC_SY900_.jpg",
        "MEN",
        "GIFTZU",
        "$98.00"
    ],
    "item2":[
        "https://5.imimg.com/data5/SELLER/Default/2023/5/306689886/QG/CY/TQ/8852934/-mg-7936.JPG",
        "MEN",
        "Synthetic",
        "$98.00"
    ],
    "item3":[
        "https://cdn.shopify.com/s/files/1/0551/6152/0298/files/8-casual-black-boot-ozji-black-original-imaguyzgu8h8bquz.jpg?v=1719645454",
        "MEN",
        "CrestWalk",
        "$98.00"
    ],
    "item4":[
        "https://img.joomcdn.net/d8e7f4ab892b24f6e6ccec6602ed55b94d7c7577_original.jpeg",
        "MEN",
        "Fashion Hot",
        "$98.00"
    ],
    "item5":[
        "https://img.joomcdn.net/59fd6d5b75145a01c45c9f03d0f9cbe12659ba69_original.jpeg",
        "WOMEN",
        "Stylish Boots",
        "$98.00"
    ],
    "item6":[
        "https://img.fruugo.com/product/4/04/765107044_max.jpg",
        "WOMEN",
        "Ankle Boots",
        "$98.00"
    ],
    "item7":[
        "https://vectragi.com/cdn/shop/files/81BE24AA-23D4-40F6-8D07-4F198B01C917.jpg?v=1733238452",
        "WOMEN",
        "Vectragi",
        "$98.00"
    ],
    "item8":[
        "https://themomedit.com/wp-content/uploads/2024/11/Sorel-ONAAve-Alpine-Waterproof-Boot.jpg",
        "WOMEN",
        "Fashion",
        "$98.00"
    ],
    "item9":[
        "https://rukminim2.flixcart.com/image/480/640/xif0q/shoe/m/c/5/10-art-ca387-vellinto-tan-original-imaguqq5ra6yrht5.jpeg?q=90",
        "MEN",
        "Vellinto",
        "$98.00"
    ]
    ,
    "item10":[
        "https://ae01.alicdn.com/kf/Sed428ca55bbe438e906ff348ffdb3563G.jpg",
        "MEN",
        "Low Sneakers",
        "$98.00"
    ],
    "item11":[
        "https://www.romeroferrera.com/cdn/shop/products/Men-Leather-Boots-Handmade-Genuine-Leather-Mens-Ankle-Boots-Handmade-High-Top-Zip-Lace-Up-Dress.jpg?v=1735906746",
        "MEN",
        "Zyan Tan",
        "$98.00"
    ],
    "item12":[
        "https://m.media-amazon.com/images/I/81l2A9aHldL._AC_UY1000_.jpg",
        "MEN",
        "Vellinto",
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