
const items = {
    "item1":[
        "https://hips.hearstapps.com/hmg-prod/images/cheap-running-shoes-lead-6850295a02e74.jpg?crop=0.668xw:1.00xh;0.196xw,0&resize=640:*",
        "MEN",
        "Conscious",
        "$98.00"
    ],
    "item2":[
        "https://vader-prod.s3.amazonaws.com/1747396913-asics-superblast-2-1000px-6827288c2a562.jpg",
        "MEN",
        "Running Shoes",
        "$98.00"
    ],
    "item3":[
        "https://vader-prod.s3.amazonaws.com/1750776363-vomero-18-1000px-685aba2466e86.jpg",
        "MEN",
        "Nike Invincible",
        "$98.00"
    ],
    "item4":[
        "https://static.nike.com/a/images/f_auto,cs_srgb/w_960,c_limit/acfdc754-3389-405b-89e6-31b99f6bb25d/the-most-supportive-running-shoes-by-nike.jpg",
        "MEN",
        "Nike SE",
        "$98.00"
    ],
    "item5":[
        "https://hips.hearstapps.com/hmg-prod/images/nike-zoom-fly-6-lead-673b6552bf19c.jpg?crop=1xw:1xh;center,top&resize=1200:*",
        "MEN",
        "Nike Zoomx",
        "$98.00"
    ],
    "item6":[
        "https://vader-prod.s3.amazonaws.com/1743694769-mhl-run-shoes-saucony-398-67eeaba8d0623.jpg",
        "MEN",
        "Best Nike",
        "$98.00"
    ],
    "item7":[
        "https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/89cfce30-5a5e-4c2f-b9bd-df5ae19a5ff7/W+NIKE+PEGASUS+PREMIUM.png",
        "MEN",
        "Running Shoes",
        "$98.00"
    ],
    "item8":[
        "https://vader-prod.s3.amazonaws.com/1754493197-adidas-evo-sl-1000px-689370acd9b80.jpg",
        "MEN",
        "Adidas running",
        "$98.00"
    ],
    "item9":[
        "https://assets.adidas.com/images/w_383,h_383,f_auto,q_auto,fl_lossy,c_fill,g_auto/be8e415f3b93413c8cfd0eb2a0e7263c_9366/runfalcon-5-running-shoes.jpg",
        "MEN",
        "adidas",
        "$98.00"
    ]
    ,
    "item10":[
        "https://www.themanual.com/tachyon/sites/9/2024/02/Adidas-Adizero-SL-e1707085485649.jpg?fit=840%2C630",
        "MEN",
        "Best Adidas",
        "$98.00"
    ],
    "item11":[
        "https://cdn.outsideonline.com/wp-content/uploads/2017/08/28/vans-ultrarange_s.jpg",
        "MEN",
        "Sneakers Vans",
        "$98.00"
    ],
    "item12":[
        "https://static.ftshp.digital/img/p/5/4/3/1/9/54319-full_product.jpg",
        "MEN",
        "Vans Runner",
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