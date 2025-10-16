import './shirts.js';


// console.log(shirts)

let initProducts = () => {
    let collection = document.getElementById("collection");
    
    shirts.forEach(element => {
    //     let some = `<div class="items">
    //   <img src="${element.colors.blue.front}" alt="" class="item_img">
    //   <p class="item_p1">item name</p>
    //   <p class="item_p2">Lorem ipsum dolor sit.</p>
    //   <div class="inner_items"><button class="btns">Quick View</button>
    //     <button class="btns"> See Page</button>
    //   </div>
    // </div>`;
        console.log(element.colors.blue.front);
    });
};
