
const items = {
    "item1":[
        "https://anthembranding.com/imager/media/Brands-retail/vans/67781/vans-old-skool-custom-by-anthem-branding_353fe568217a4ecd8f2727f818d6534e.webp",
        "MEN",
        "VANS ERA ",
        "$98.00"
    ],
    "item2":[
        "https://patchcollection.com/cdn/shop/products/gg_print_black.jpg",
        "MEN",
        "Vans Black",
        "$98.00"
    ],
    "item3":[
        "https://images.journeys.com/images/products/1_805401_FS_HERO.JPG",
        "MEN",
        "Vans Shoes",
        "$98.00"
    ],
    "item4":[
        "https://5.imimg.com/data5/SELLER/Default/2023/9/340892982/UJ/ND/GI/187501904/vans-shoes.jpg",
        "MEN",
        "Skool Vans",
        "$98.00"
    ],
    "item5":[
        "https://southcoast.com/cdn/shop/products/download_f8f39b5a-dea9-4f48-9dd0-5e588fce4893.png?v=1757033504",
        "WOMEN",
        "Canvas Shoes",
        "$98.00"
    ],
    "item6":[
        "https://cdn.shopify.com/s/files/1/1548/8571/products/VN0A5KRDAVN-ALT2.jpg?v=1648162926",
        "WOMEN",
        "Vans Shoes",
        "$98.00"
    ],
    "item7":[
        "https://i.pinimg.com/736x/e8/6a/11/e86a115ffbde451ee1f5be6e25e33a3e.jpg",
        "WOMEN",
        "Old Skool",
        "$98.00"
    ],
    "item8":[
        "https://i.ebayimg.com/images/g/6yYAAeSwLrdooVvb/s-l1200.jpg",
        "WOMEN",
        "Vans Classic",
        "$98.00"
    ],
    "item9":[
        "https://u-mercari-images.mercdn.net/photos/m50001609846_1.jpg",
        "MEN",
        "White Shoes",
        "$98.00"
    ]
    ,
    "item10":[
        "https://i.ebayimg.com/images/g/PUsAAOSwSYVf4-l9/s-l1200.jpg",
        "MEN",
        "Low Sneakers",
        "$98.00"
    ],
    "item11":[
        "https://s.alicdn.com/@sc04/kf/H069cb7ce229b4e2cb7ce3134c1c3fc99t/Fashion-Walking-Style-Canvas-Trendy-Shoes-Vulcanize-Shoes-Men-and-Women-Canvas-Shoes-Sneakers.jpg_300x300.jpg",
        "MEN",
        "Canvas Shoes",
        "$98.00"
    ],
    "item12":[
        "https://i.ebayimg.com/thumbs/images/g/5kAAAeSwwxJo7eYP/s-l1200.webp",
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