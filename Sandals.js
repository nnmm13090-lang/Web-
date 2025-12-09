
const items = {
    "item1":[
        "https://image.made-in-china.com/202f0j00tfHqawFPCdpe/2024-Top-Fashion-Luxury-Women-Female-Sandals-Shoe-Elegance-Comfort-Lady-Sandal-Shoes-Woman-Female-Summer-Footwear.webp",
        "WOMEN",
        "Luxury",
        "$98.00"
    ],
    "item2":[
        "https://store.newhanfu.com/wp-content/uploads/2019/06/Womens-Retro-High-Heels-For-Hanfu-Fashion-Cheongsam-Shoes-2.jpg",
        "WOMEN",
        "Retro High",
        "$98.00"
    ],
    "item3":[
        "https://kxadmin.metroshoes.com/product/40-303/550/40-303LA11.jpg",
        "WOMEN",
        "Ladies Sandals",
        "$98.00"
    ],
    "item4":[
        "https://www.aroundalways.com/cdn/shop/files/JashnSandals1.jpg?v=1748329791&width=1800",
        "WOMEN",
        "Bridal Sandals",
        "$98.00"
    ],
    "item5":[
        "https://i5.walmartimages.com/asr/39c21936-876b-43a5-912d-91413cdf57f2.107efae56efcc0b99c19509bbcb3379c.jpeg",
        "WOMEN",
        "ABPWLYs",
        "$98.00"
    ],
    "item6":[
        "https://admin.mochishoes.com/product/33-1224/660/33-1224-23-36-1.jpg",
        "WOMEN",
        "High Top",
        "$98.00"
    ],
    "item7":[
        "https://carltonlondon.co.in/cdn/shop/files/2_3f74ac87-4e10-4b77-98a2-d4c9266439b6.jpg?v=1754546682",
        "WOMEN",
        "Slipstream",
        "$98.00"
    ],
    "item8":[
        "https://admin.mochishoes.com/product/33-1208/660/33-1208-66-36-1.jpg",
        "WOMEN",
        "Lightweight ",
        "$98.00"
    ],
    "item9":[
        "https://www.sojoee.com/wp-content/uploads/2023/09/FTW-1206-Pink-ankle-strap-sandals-450x450.jpg",
        "WOMEN",
        "White Shoes",
        "$98.00"
    ]
    ,
    "item10":[
        "https://kxadmin.metroshoes.com/product/34-353/550/34-353LA20.jpg",
        "WOMEN",
        "Low Sneakers",
        "$98.00"
    ],
    "item11":[
        "https://admin.mochishoes.com/product/40-243/660/40-243LA11.jpg",
        "WOMEN",
        "Canvas Shoes",
        "$98.00"
    ],
    "item12":[
        "https://i.ebayimg.com/thumbs/images/g/dCUAAOSwhJlkf~FH/s-l1200.webp",
        "WOMEN",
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