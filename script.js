function generateScheme() {
  const baseColor = document.getElementById('base-color').value;
  const schemeMode = document.getElementById('scheme-mode').value;
  console.log(baseColor);
  console.log(schemeMode);

  fetch(
    `https://www.thecolorapi.com/scheme?mode=${schemeMode}&hex=${baseColor.slice(1)}`
  )
    .then((response) => response.json())
    .then((data) => {
      console.log(data);
      let html = '';

      html += `
      <img src="${data.image.bare}" alt="Color Image" />
      `;
      document.getElementById('image-container').innerHTML = html;
    })
    .catch((error) => {
      console.error(error);
    });
}
