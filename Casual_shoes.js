
const items = {
    "item1":[
        "https://fausto.in/cdn/shop/files/FST_FJDWC-7008_SKY_0_400x.jpg?v=1694239131",
        "WOMEN",
        "Blue Fashion",
        "$98.00"
    ],
    "item2":[
        "https://images.meesho.com/images/products/403937277/stwce_512.webp?width=512",
        "WOMEN",
        "Light Weight",
        "$98.00"
    ],
    "item3":[
        "https://assets.ajio.com/medias/sys_master/root/20231020/vKQQ/65318916afa4cf41f55234b2/-473Wx593H-466728178-pink-MODEL.jpg",
        "WOMEN",
        "Knitted Slip",
        "$98.00"
    ],
    "item4":[
        "https://i.pinimg.com/236x/c9/3a/bf/c93abfbbf3f3a537df8c45fd30e594f4.jpg",
        "WOMEN",
        "casual shoes",
        "$98.00"
    ],
    "item5":[
        "https://rukminim2.flixcart.com/image/480/580/xif0q/shoe/z/g/r/6-hplthpltaddy2whitepink-6-okaywalk-white-pink-original-imah6etqtfgyuhmf.jpeg?q=90",
        "WOMEN",
        "OKAYWALK",
        "$98.00"
    ],
    "item6":[
        "https://m.media-amazon.com/images/I/61GpeUi6WjL._AC_UY1000_.jpg",
        "WOMEN",
        "Casual ",
        "$98.00"
    ],
    "item7":[
        "https://www.chic.ae/_next/image/?url=https%3A%2F%2Fcdn.chic.ae%2Fuploads%2Fstylish%20shoes%20for%20women.webp&w=2048&q=100",
        "WOMEN",
        "Genuine",
        "$98.00"
    ],
    "item8":[
        "https://stylestryproductionwls47sou4z.cdn.e2enetworks.net/images/products/medium/4f0f5504f09280c358ee99326e892678f8e198f3.webp",
        "WOMEN",
        "Casual Pink",
        "$98.00"
    ],
    "item9":[
        "https://stylestryproductionwls47sou4z.cdn.e2enetworks.net/images/products/medium/c7d0d8fcc1c89630fb94449075fe8fd5a683e224.webp",
        "WOMEN",
        " White Casual ",
        "$98.00"
    ]
    ,
    "item10":[
        "https://assets.ajio.com/medias/sys_master/root/20250214/wthM/67af2f172960820c4983b67b/-473Wx593H-700430288-grey-MODEL.jpg",
        "WOMEN",
        "Casual Slip",
        "$98.00"
    ],
    "item11":[
        "https://assets.ajio.com/medias/sys_master/root/20240920/AYhM/66ecd005260f9c41e815e094/-473Wx593H-700446276-white-MODEL.jpg",
        "WOMEN",
        "White Casual",
        "$98.00"
    ],
    "item12":[
        "https://5.imimg.com/data5/SELLER/Default/2024/6/428727156/AK/IX/ME/224556182/casual-women-shoes-500x500.jpg",
        "WOMEN",
        "Leather Casual",
        "$98.00"
    ],
};

const cards = document.getElementById("rowCard");
const keys = Object.keys(items);

cards.innerHTML = ``;
for(let i = 0; i < keys.length; i ++)
    cards.innerHTML += `<div style="padding:10px" class=" col-xl-3 col-lg-4 col-md-6 col-sm-12 mt-1">
                    <div style="width: 308px; height:420px; border-radius:inherit; box-shadow: 0px 0px 2px gray;" class="card">
                        <div style="width: 100%; height:78%" class="card-img d-flex justify-content-center">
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