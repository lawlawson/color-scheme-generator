fetch('https://www.thecolorapi.com/id?hex=0047AB')
  .then((response) => response.json())
  .then((data) => {
    let html = '';

    html += `
      <img src="${data.image.bare}" alt="Color Image" />
      `;
    document.getElementById('image-container').innerHTML = html;
  });
