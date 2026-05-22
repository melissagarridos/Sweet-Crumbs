const categories = document.querySelectorAll(".category")

const cards = document.querySelectorAll(".card")

categories.forEach((category) => {

    category.addEventListener("click", () => {

        const selectedCategory = category.id

        // REMOVE ACTIVE STYLE FROM ALL CATEGORIES
        categories.forEach((item) => {

            const box = item.querySelector(".category-box")

            box.classList.remove(
                "bg-pink-400",
                "scale-110",
                "shadow-lg"
            )

            box.classList.add("bg-pink-50")
        })

        // ADD ACTIVE STYLE TO CLICKED CATEGORY
        const selectedBox = category.querySelector(".category-box")

        selectedBox.classList.remove("bg-pink-50")

        selectedBox.classList.add(
            "bg-pink-400",
            "scale-110",
            "shadow-lg"
        )

        // FILTER CARDS
        cards.forEach((card) => {

            if( selectedCategory === "everything"){

                card.classList.remove("hidden")
            
            }

            else if(card.classList.contains(selectedCategory)) {


                card.classList.remove("hidden")

            } else {

                card.classList.add("hidden")

            }

        })

    })

})



