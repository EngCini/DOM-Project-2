// this means that the HTML document has been completely loaded and parsed
document.addEventListener('DOMContentLoaded', function(){
    const colorBox = document.getElementById("color-box");

    const colorButton = document.getElementById("change-color-btn");

    colorButton.addEventListener('click', function(){
        
        // Set colorBox's background color equal to whatever getRandomColor() returns
        colorBox.style.backgroundColor = getRandomColor();
    });
});

function getRandomColor(){
    // an array to store the characters
    const characters = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 'A', 'B', 'C', 'D', 'E', 'F'];

    // a variable to keep track of the random numbers
    let color = '#';

    // a loop to access every character
    for (let i = 0; i < 6; i++) {

        // math random gives us something between 0 and 1
        // math floor gives us a random whole-number index between 0 and 15
        const randomIndex = Math.floor(Math.random() * characters.length);

        // update the color variable through each loop
        color += characters[randomIndex];
    }

    return color;
}