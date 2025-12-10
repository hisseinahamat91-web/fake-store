fetch('https://fakestoreapi.com/products')
    .then(response => response.json())
    .then(data => {


        //data n'existe que la


        afficherproduit(data)

    })

//role:afficher dans la page web les cartes produit des produits-> tableau d'objets
//parametre: des produits-> tableau d'objets


function afficherproduit(tableaudeprduits) {

    //afficher tous les titre de prodits
    //prendre les produits un par un



   
    tableaudeprduits.forEach(produit => {
        let titre = produit.title
        let prix = produit.price
        let description = produit.description
        let category = produit.category
        let image = produit.image

        document.getElementById("section1").innerHTML += ` 
        
                                        
                                        <div class="card flex align-center ">
                                        <img class="img w-23" src="${image}">
                                        <div class="w-48">
                                        <h2> ${titre}</h2>
                                        <p>${category} </p>
                                        </div>
                                       <p class="w-23 price">   ${prix} euros </p>
                                        </div>           
                              
                           `

        console.log(tableaudeprduits)

    });

    
}








