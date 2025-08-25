
    // //console.log('Hello world, My name is Ryan')

    // setTimeout(() => {
    //     const p = document.querySelector('p')
    //     p.textContent = "Welcome to JavaScript"
    // }, 3000)

    // //setTimeout(() => {
    //     const h1 = document.querySelector('h1')
    //     h1.textContent = "Ryan"
    // //}, 5000)


setInterval(() => {
    const now = new Date()

    const p = document.querySelector('p')
    p.textContent = now.getMinutes()

}, 1000)