const transition = document.getElementById("transition")

const card1 = document.querySelector(".card1").addEventListener("click", () => {
    transition.classList.add("active")

    setTimeout(() => {
        window.location.href = "nasgor.html"
    }, 700)

    window.addEventListener("pageshow", () => {
        transition.classList.remove("active")
    })

})

const card2 = document.querySelector(".card2").addEventListener("click", () => {
    transition.classList.add("active")

    setTimeout(() => {
        window.location.href = "MieGoreng.html"
    }, 700)
})

const card3 = document.querySelector(".card3").addEventListener("click", () => {
    transition.classList.add("active")

    setTimeout(() => {
        window.location.href = "NasiPecel.html"
    }, 700)
})

const card4 = document.querySelector(".card4").addEventListener("click", () => {
    transition.classList.add("active")

    setTimeout(() => {
        window.location.href = "RiceBowl.html"
    }, 700)
})

const card5 = document.querySelector(".card5").addEventListener("click", () => {
    transition.classList.add("active")

    setTimeout(() => {
        window.location.href = "Mendoan.html"
    }, 700)
})

const card6 = document.querySelector(".card6").addEventListener("click", () => {
    transition.classList.add("active")

    setTimeout(() => {
        window.location.href = "Fries.html"
    }, 700)
})

const card7 = document.querySelector(".card7").addEventListener("click", () => {
    transition.classList.add("active")

    setTimeout(() => {
        window.location.href = "Americano.html"
    }, 700)
})

const card8 = document.querySelector(".card8").addEventListener("click", () => {
    transition.classList.add("active")

    setTimeout(() => {
        window.location.href = "Latte.html"
    }, 700)
})

const card9 = document.querySelector(".card9").addEventListener("click", () => {
    transition.classList.add("active")

    setTimeout(() => {
        window.location.href = "ButterScotch.html"
    }, 700)
})