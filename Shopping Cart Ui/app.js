let tempproduct={}
function addToCart(name,price,image){
    
    let tempproduct ={
        proname: name,
        proprice: price,
        proimage: image
    }
  document.getElementById("box").classList.remove("d-none");
  document.getElementById("box").classList.add("d-block");
}
function cancel(){
    document.getElementById("box").classList.remove("d-block");
  document.getElementById("box").classList.add("d-none");
}
function add(){
      let cart = JSON.parse(localStorage.getItem("cart")) || [] ;
    let exitproduct= cart.find((item)=> item.name === tempproduct.proname);
    if(exitproduct){
        exitproduct.qty += 1
    }else{
        let product = {
        id : cart.length + 1,
        name:tempproduct.proname,
        price:tempproduct.proprice,
        image:tempproduct.proimage,
        qty:1
    }
    cart.push(product);
    }

    
    
    localStorage.setItem("cart",JSON.stringify(cart));
    cancel();
}
function mgmg(){
    localStorage.removeItem("cart");
}
