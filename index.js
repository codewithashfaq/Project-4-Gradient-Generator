document.addEventListener("DOMContentLoaded", () => {
  // Buttons and copyCode div
  const colorBtn1 = document.getElementById("colorBtn1");
  const colorBtn2 = document.getElementById("colorBtn2");
  const copyCode = document.querySelector(".copy-code");

  // Initial colors
  let color1 = "#051937";
  let color2 = "#008793";

  // Generate random hex color
  const generateHexColor = () => {
    const hexValues = "0123456789abcdef";
    let hexCode = "#";
    for (let i = 0; i < 6; i++) {
      hexCode += hexValues[Math.floor(Math.random() * 16)];
    }
    return hexCode;
  };

  // Update gradient function
  const updateGradient = () => {
    const gradient = `linear-gradient(to right top, ${color1}, ${color2})`;
    document.body.style.backgroundImage = gradient;
    copyCode.innerText = `background-image: ${gradient}`;
  };

  // Button1 click → change color1
  colorBtn1.addEventListener("click", () => {
    color1 = generateHexColor();
    colorBtn1.innerText = color1;
    colorBtn1.style.backgroundColor = color1;
    updateGradient();
  });

  // Button2 click → change color2
  colorBtn2.addEventListener("click", () => {
    color2 = generateHexColor();
    colorBtn2.innerText = color2;
    colorBtn2.style.backgroundColor = color2;
    updateGradient();
  });

  // Click copyCode to copy gradient CSS
  copyCode.addEventListener("click", () => {
    navigator.clipboard.writeText(copyCode.innerText);
    copyCode.innerText = "Copied!"; // temporary feedback
    setTimeout(updateGradient, 1000); // revert to gradient code
  });
});
