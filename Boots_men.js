
const items = {
    "item1":[
        "https://i5.walmartimages.com/seo/Mens-Winter-Boots-Chunky-Mid-Heel-Shoes-Fashion-Ankle-Boots_77601e09-8733-4b06-a4c5-361b9512bb34.f54a2362d48f122cdebf7adc0fa5bc3c.jpeg",
        "MEN",
        "Ankle Boots",
        "$98.00"
    ],
    "item2":[
        "https://i5.walmartimages.com/seo/Tawop-Womens-Combat-Boots-Men-S-Casual-High-Top-Leather-Shoes-Warm-Short-Boots-Trendy-Men-S-Shoes-Brown-Boots-For-Women-Tan-Boots-For-Women_fbd902fb-a31b-42f4-ae44-87f34b494411.663a7d5c02918ee45a99abe2db434ecf.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF",
        "MEN",
        "Tawop",
        "$98.00"
    ],
    "item3":[
        "https://m.media-amazon.com/images/I/51+pE8pIM5L._AC_UF1000,1000_QL80_.jpg",
        "MEN",
        "Trendy High",
        "$98.00"
    ],
    "item4":[
        "https://img.joomcdn.net/c98142f75be4f3b1ebb8301f7754101867a13c97_original.jpeg",
        "MEN",
        "Casual Boot ",
        "$98.00"
    ],
    "item5":[
        "https://img.joomcdn.net/cf71799f9d8ac68fa044eb3caea7d60f924f6997_original.jpeg",
        "MEN",
        "FashionMale",
        "$98.00"
    ],
    "item6":[
        "https://5.imimg.com/data5/ANDROID/Default/2023/7/325556914/MO/EQ/CK/151835273/product-jpeg-500x500.jpg",
        "MEN",
        "Leather shoes",
        "$98.00"
    ],
    "item7":[
        "https://i5.walmartimages.com/seo/jjayotai-Shoes-for-Men-Men-S-Casual-High-Top-Leather-Shoes-Warm-Short-Boots-Trendy-Men-S-Shoes-Rollbacks_97bb0874-6eb6-4ca4-84fc-363f9a738b16.6686d82583943c3fcefe893987dfef09.jpeg",
        "MEN",
        "Brown Leather",
        "$98.00"
    ],
    "item8":[
        "https://i5.walmartimages.com/seo/YOUSNH-New-Mid-Top-Durable-Ankle-Boots-Men-Outdoor-Mountaineering-Hiking-Shoes-Camping-Riding-Hiking-Versatile-Boots-Sneakers-for-Men-Black-9_2ba2bb91-d2d0-455c-b671-2dcde92a3ed4.0b938cdc372fadf78a595c8f0189076d.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF",
        "MEN",
        "Boots High",
        "$98.00"
    ],
    "item9":[
        "https://rukminim2.flixcart.com/image/480/580/xif0q/shoe/y/6/s/10-men-leather-comfort-boots-carboy-black-original-imah2mzueg29c6rq.jpeg?q=90",
        "MEN",
        "Police Dress ",
        "$98.00"
    ]
    ,
    "item10":[
        "https://ae01.alicdn.com/kf/S2abce6a1e9284328ac11ef37098d4413x.jpg",
        "MEN",
        "Low Sneakers",
        "$98.00"
    ],
    "item11":[
        "https://img.joomcdn.net/c87ddb54c2cf796b1d3246fff2573074e8fd3254_original.jpeg",
        "MEN",
        "Fashion",
        "$98.00"
    ],
    "item12":[
        "https://cdn.media.amplience.net/i/clarks/db-us-boots-hub-plp-2-wk43-aw25?w=412&fmt=auto",
        "MEN",
        "Men's Boots",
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