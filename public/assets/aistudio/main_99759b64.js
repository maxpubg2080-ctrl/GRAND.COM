


let cardList = document.querySelector('.card-list')

function handlerFunction() {
    fetch('https://muslimtraveldata.vercel.app/post')
    .then(res => res.json())
    .then(data=> {
        data.forEach((e)=>{
            let newDiv = document.createElement('div')
            newDiv.className = 'col-12 col-md-6 col-lg-3 mb-5 mb-lg-0 mt-5 '

            newDiv.innerHTML= `
                    <div class="card-wrap " >
                        <div class="con-img-wrap m-auto "style="border-radius:10px;">
                            <img src="${e.img}" class="img-fluid  mx-auto d-block w-100 "
                                alt="product picture" style="height:250px;">
                            <div class="offer-tag  bg-info">Yangi</div>
                            <span class="wishlist-tag"><i class="bi bi-heart"></i></span>
                        </div>
                        <div class="con-wrap mt-4">
                            <h2 class="fs-6 mt-4 fw-bold text-truncate">${e.title}</h2>
                            <p class="mb-2 theme-text-accent-two small">${e.desc}</p>
                            <div class="d-flex bottom mb-2">
                                <div class="rating-cover">
                                    <span class="p-1 small rounded-1 bg-danger theme-text-white">x</span>
                                    <span class="me-2 small theme-text-accent-one">Eski Narx:</span>
                                    <span class="small"><del>${e.oldprice}$</del></span>
                                </div>
                            </div>
                            <p class="mb-0 theme-text-accent-one">Yangi Narx ${e.price}$</p>
                        </div>
                    </div>`
            cardList.append(newDiv)
        })
    })
}

handlerFunction()



