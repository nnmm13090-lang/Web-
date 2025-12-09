
const items = {
    "item1":[
        "https://m.media-amazon.com/images/I/51KDN-J75TL._AC_UF1000,1000_QL80_.jpg",
        "WOMEN",
        "High Heel",
        "$98.00"
    ],
    "item2":[
        "https://www.nozomishoes.ie/cdn/shop/products/LODI_highheel-gold_056.jpg?v=1617381108",
        "WOMEN",
        "Lodi",
        "$98.00"
    ],
    "item3":[
        "https://m.media-amazon.com/images/I/518pvtw7MPL._AC_UF1000,1000_QL80_.jpg",
        "WOMEN",
        "HOESCZS ",
        "$98.00"
    ],
    "item4":[
        "https://tiesta.in/cdn/shop/products/WhatsAppImage2019-02-27at6.41.30PM1.jpg?v=1643012628",
        "WOMEN",
        "Blush Bride",
        "$98.00"
    ],
    "item5":[
        "https://ae01.alicdn.com/kf/Hd062c2e77cad4329be3ae2ac25e722b5y.jpg_960x960.jpg",
        "WOMEN",
        "Clearance",
        "$98.00"
    ],
    "item6":[
        "https://i.pinimg.com/474x/bf/12/b4/bf12b407c961b27e0f9eaed230d83493.jpg",
        "WOMEN",
        "900+ Best ",
        "$98.00"
    ],
    "item7":[
        "https://i.ebayimg.com/thumbs/images/g/dT0AAOSwqtdl68bA/s-l1000.jpg",
        "WOMEN",
        "Canvas",
        "$98.00"
    ],
    "item8":[
        "https://boho-mood.com/cdn/shop/files/boho-chic-high-heels-29850717782214_2000x.jpg?v=1732469946",
        "WOMEN",
        "Boho Chic",
        "$98.00"
    ],
    "item9":[
        "https://bakla.ug/media/products/1721246876_b2d2cf77a3d3527ee20e.jpg",
        "WOMEN",
        "Ladies unique",
        "$98.00"
    ]
    ,
    "item10":[
        "https://m.media-amazon.com/images/I/61HrivZWEHL._AC_UF1000,1000_QL80_.jpg",
        "WOMEN",
        "Shoes Office",
        "$98.00"
    ],
    "item11":[
        "https://images.laceandfavour.com/_cache/_products/1700x1700/perfect-bridal-arabella-dyeable-ivory-satin-high-block-heels-with-oversized-bow-lifestyle-2.jpg",
        "WOMEN",
        "Kate Whitcomb",
        "$98.00"
    ],
    "item12":[
        "https://www.linoperros.com/cdn/shop/files/LWF00150BEIGE_370x230@2x.webp?v=1749254903",
        "WOMEN",
        "High Heel",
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